"""Times every word of an episode script against its narration audio.

Usage: python align-narration.py --language id [--threads N] [--model medium] SCRIPT.md NARRATION.wav OUT.json
Reads beats headed "### N · Title" and the narration line labelled with the language code
in capitals, such as `- **ID:** "…"`.
Whisper supplies the timing; the script supplies the spelling, so numbers and
joined words that Whisper writes differently still get their own times.
Each beat ends and the next begins at the longest pause between them.
"""

import argparse
import json
import os
import re
import subprocess
from difflib import SequenceMatcher

import numpy as np
from faster_whisper import WhisperModel

SAMPLE_RATE = 16000
FRAME = 160
QUIET_LEVEL = 0.01
MIN_PAUSE = 0.12
BEAT_HEADER = re.compile(r"^### (\d+) · (.+)$")


def letters(text):
    return re.sub(r"[^a-z]", "", text.lower())


def load_audio(path):
    decoded = subprocess.run(
        ["ffmpeg", "-v", "error", "-i", path, "-ac", "1", "-ar", str(SAMPLE_RATE), "-f", "f32le", "-"],
        capture_output=True, check=True,
    )
    return np.frombuffer(decoded.stdout, dtype=np.float32)


def script_beats(script_path, language):
    narration_line = re.compile(rf'^- \*\*{re.escape(language.upper())}:\*\* "(.*)"$')
    beats = []
    for line in open(script_path, encoding="utf8").read().splitlines():
        header, narration = BEAT_HEADER.match(line), narration_line.match(line)
        if header:
            beats.append({"beat": int(header[1]), "title": header[2], "words": []})
        elif narration and beats:
            beats[-1]["words"] = [{"text": word} for word in narration[1].split()]
    return beats


def heard_letters(audio, options):
    model = WhisperModel(options.model, device="cpu", compute_type="int8", cpu_threads=options.threads)
    segments, _ = model.transcribe(audio, language=options.language, beam_size=5, word_timestamps=True)
    timed = []
    for word in (w for segment in segments for w in segment.words):
        chars = letters(word.word)
        step = (word.end - word.start) / max(len(chars), 1)
        timed += [(char, word.start + i * step, word.start + (i + 1) * step) for i, char in enumerate(chars)]
    return timed


def stamp_words(words, heard):
    spoken = [(char, word) for word in words for char in letters(word["text"])]
    matcher = SequenceMatcher(None, "".join(c for c, _ in spoken), "".join(c for c, _, _ in heard), autojunk=False)
    for block in matcher.get_matching_blocks():
        for offset in range(block.size):
            word, (_, start, end) = spoken[block.a + offset][1], heard[block.b + offset]
            word.setdefault("start", start)
            word["end"] = end


def fill_unheard(words, duration):
    for index, word in enumerate(words):
        before = words[index - 1]["end"] if index else 0.0
        after = next((w["start"] for w in words[index + 1:] if "start" in w), duration)
        word.setdefault("start", before)
        word.setdefault("end", after)


def quiet_stretches(audio):
    frames = audio[: len(audio) // FRAME * FRAME].reshape(-1, FRAME)
    quiet = np.sqrt((frames**2).mean(axis=1)) < QUIET_LEVEL
    edges = np.flatnonzero(np.diff(np.concatenate(([0], quiet.astype(int), [0]))))
    stretches = [(start * FRAME / SAMPLE_RATE, end * FRAME / SAMPLE_RATE) for start, end in zip(edges[::2], edges[1::2])]
    return [(start, end) for start, end in stretches if end - start >= MIN_PAUSE]


def snap_to_pauses(beats, stretches):
    spoken = [beat["words"] for beat in beats if beat["words"]]
    for before, after in zip(spoken, spoken[1:]):
        last, first = before[-1], after[0]
        inside = [(s, e) for s, e in stretches if s > last["start"] and e < first["end"]]
        if inside:
            last["end"], first["start"] = max(inside, key=lambda stretch: stretch[1] - stretch[0])


def parse_arguments():
    parser = argparse.ArgumentParser(description="Time every script word against the narration audio.")
    parser.add_argument("--language", required=True, help="Whisper language code, such as id or en")
    parser.add_argument("--threads", type=int, default=os.cpu_count(), help="CPU threads for Whisper")
    parser.add_argument("--model", default="medium", help="Whisper model size")
    parser.add_argument("script")
    parser.add_argument("audio")
    parser.add_argument("out")
    return parser.parse_args()


def main():
    options = parse_arguments()
    audio = load_audio(options.audio)
    duration = len(audio) / SAMPLE_RATE
    beats = script_beats(options.script, options.language)
    words = [word for beat in beats for word in beat["words"]]
    stamp_words(words, heard_letters(audio, options))
    fill_unheard(words, duration)
    snap_to_pauses(beats, quiet_stretches(audio))
    for beat in beats:
        beat["start"] = beat["words"][0]["start"] if beat["words"] else None
        beat["end"] = beat["words"][-1]["end"] if beat["words"] else None
    document = {"duration": round(duration, 3), "beats": beats}
    open(options.out, "w", encoding="utf8").write(json.dumps(document, ensure_ascii=False, indent=1))


main()
