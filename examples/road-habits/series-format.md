# Series format

One bad road habit per episode, on a motorbike or in a car, as Indonesian riders and drivers really do it. The habit plays out and goes wrong, the tape rewinds, and the right way plays out. Vertical 9:16, 70 to 85 seconds.

The script formula comes from transcripts of @howcomeid and @youbuiltit (in `references/transcripts/`). Both channels run the same engine; this series uses the engine, never their lines.

## Brief

Each episode starts from:

- The habit, in the user's words.
- A road photo or description of how riders or drivers really do it. Ask for one when it is missing.
- The episode number and a short slug, such as `ep07-ngetem-di-bahu`.

Restate the habit as people really do it before writing: motorbike or car, how many vehicles, where on the road, what time.

## Production settings

| Setting | Value |
|---------|-------|
| Narration language | `id` |
| Voice | `id-id-storyteller-1` (Storyteller 1, young woman, Jakarta accent) on Gemini 3.8 Flash TTS |
| Style | "relaxed and playful, like telling a friend a story" |
| Pause between beats | `<short pause>` |
| Spoken words | 150–190 |
| Frame | 1080×1920, 30 fps |

The voice delivers about 2.2 words a second, so a 150–190-word script runs 70–85 seconds. Shot timings come from the measured audio. The free tier is free of charge; content sent on it is used to improve Google's products.

Short sound words get misheard as ordinary words, sometimes rude ones ("brak" comes out as "berak"). Check every sound word in the Whisper transcript, and re-take or splice in a clean take when one comes out wrong.

## Script rules

Lay each script out like episode 1: numbered beats, each with an `ID` line, an `EN` translation and a `Visual` line.

1. **Talk to the viewer.** One narrator, second person ("kamu") from the first word to the last. The rider or driver on screen is the viewer. No named characters, no dialogue.
2. **Open with the habit as a smart shortcut.** The first line sells the shortcut the way the viewer would justify it, with a concrete number ("dua ratus meter", "putar baliknya sekilo"), then asks a curiosity question.
3. **Chain every line.** Each line is a problem ("Masalahnya", "Tapi", "Eh") or a fix ("Jadi", "Makanya", "Biar"). Every problem comes out of the line before it.
4. **Short sentences.** Six to eight words. The narrator talks almost non-stop, about 2.5 words a second, in casual Jakarta speech ("nggak", "dateng", "liat", "abis").
5. **The habit as it happens on the road.** Show it with the numbers, place and time people really do it, such as a whole line of bikes hugging the kerb in the rush-hour jam.
6. **Local, everyday consequences.** Bengkel, tukang urut, spilled shopping, the angkot audience. Cartoon crashes, no blood. Pedestrians always come out unhurt.
7. **Rewind without words.** The tape rewinds on screen to a rewind sound, with no narration. The next line is the fix ("Jadi kamu …"), the way every turn in the references runs on "Tapi" and "Jadi". The right way runs as its own problem-fix chain and ends better than the viewer expects.
8. **One real fact near the end, told inside the story.** A surprising number the viewer feels, such as a fine, a distance or a time, spoken as the next link in the chain. Article numbers and law quotes stay in the script's legal basis and are never spoken.
9. **Close short.** One cost line ("Telat sepuluh menit. Tangan utuh, dompet utuh.") and a comment question about the viewer's own roads.

Their signature lines stay theirs: "Kalau kamu …, kamu udah punya …", "Selamat! Kamu udah bikin …" and "Habis ini, mau kita bongkar apa?" never appear in this series.

## Visual rules

- Traffic keeps left, as in Indonesia. Every scene is checked against that before render.
- The viewer's motorbike or car carries the `KAMU` name tag in every street shot.
- Local detail in every shot: gang mouths, ruko, angkot, gerobak, warung, plastic chairs, flip-flops, mirrorless scooters.
- No real brands, shop names or number plates.
- Each narration line gets its own shot, so a cut lands every 2–3 seconds.

## Facts and sources

Each right way matches UU 22/2009 tentang Lalu Lintas dan Angkutan Jalan, quoted verbatim in the script's legal basis from the full text at https://jdih.kemenkeu.go.id/fullText/2009/22TAHUN2009UU.htm (a text copy is in `references/law/uu22-2009.txt`). The BPK register lists the law as amended by UU 6/2023; whether that amendment touched the quoted articles is unchecked.
