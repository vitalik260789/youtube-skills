"""Тайминги слов озвучки (faster-whisper) -> voice/align/NN_words.json. python3 tools/words.py 07 08 ..."""
import json, pathlib, sys
from faster_whisper import WhisperModel
ROOT = pathlib.Path(__file__).resolve().parent.parent
m = WhisperModel("medium", device="cpu", compute_type="int8")
for b in sys.argv[1:]:
    segs, _ = m.transcribe(str(ROOT / "voice" / "out" / f"{b}.mp3"), language="ru", word_timestamps=True, beam_size=5)
    words = [{"w": w.word.strip(), "t0": round(w.start, 2), "t1": round(w.end, 2)} for s in segs for w in s.words]
    (ROOT / "voice" / "align" / f"{b}_words.json").write_text(json.dumps(words, ensure_ascii=False, indent=0), encoding="utf-8")
    print(b, len(words), "words", flush=True)
