"""Writes what Whisper hears in each audio or video file, one timed line per segment.

Usage: python transcribe.py --language id --out OUT_DIR [--threads N] [--model medium] FILE...
Writes OUT_DIR/<file stem>.txt with lines like "[0:04.6–0:07.6] text".
"""

import argparse
import os
import subprocess
from pathlib import Path

import numpy as np
from faster_whisper import WhisperModel

SAMPLE_RATE = 16000


def timecode(seconds):
    minutes, rest = divmod(seconds, 60)
    return f"{int(minutes)}:{rest:04.1f}"


def load_audio(path):
    decoded = subprocess.run(
        ["ffmpeg", "-v", "error", "-i", str(path), "-ac", "1", "-ar", str(SAMPLE_RATE), "-f", "f32le", "-"],
        capture_output=True, check=True,
    )
    return np.frombuffer(decoded.stdout, dtype=np.float32)


def transcribe(model, path, language):
    segments, _ = model.transcribe(load_audio(path), language=language, beam_size=5, vad_filter=True)
    return [f"[{timecode(s.start)}–{timecode(s.end)}] {s.text.strip()}" for s in segments]


def parse_arguments():
    parser = argparse.ArgumentParser(description="Transcribe audio or video files with Whisper.")
    parser.add_argument("--language", required=True, help="Whisper language code, such as id or en")
    parser.add_argument("--out", required=True, type=Path, help="folder for the .txt transcripts")
    parser.add_argument("--threads", type=int, default=os.cpu_count(), help="CPU threads for Whisper")
    parser.add_argument("--model", default="medium", help="Whisper model size")
    parser.add_argument("files", nargs="+", type=Path)
    return parser.parse_args()


def main():
    options = parse_arguments()
    options.out.mkdir(parents=True, exist_ok=True)
    model = WhisperModel(options.model, device="cpu", compute_type="int8", cpu_threads=options.threads)
    for path in options.files:
        rows = transcribe(model, path, options.language)
        (options.out / f"{path.stem}.txt").write_text("\n".join(rows) + "\n", encoding="utf8")


main()
