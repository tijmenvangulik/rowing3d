"""Browse a sound archive and convert selected files to looping-friendly Ogg Vorbis."""
import argparse
from pathlib import Path
import re
import subprocess
from zipfile import ZipFile

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("source", type=Path, help="ZIP, folder or single audio file")
parser.add_argument("search", nargs="*", help="case-insensitive fragments, all must match")
action = parser.add_mutually_exclusive_group()
action.add_argument("--levels", type=float, metavar="LUFS", help="measure each match and estimate gain for a target loudness")
action.add_argument("--import", dest="name", help="convert one match to public/sounds/NAME.ogg")
args = parser.parse_args()
archive = ZipFile(args.source) if args.source.suffix.lower() == ".zip" else None
if archive:
    files = archive.namelist()
elif args.source.is_dir():
    files = [str(p) for p in args.source.rglob("*") if p.is_file()]
elif args.source.is_file():
    files = [str(args.source)]
else:
    parser.error("source not found")

matches = sorted(f for f in files if f.lower().endswith((".wav", ".flac", ".ogg", ".mp3", ".m4a", ".aiff"))
                 and all(term.lower() in f.lower() for term in args.search))
if args.name is None:
    for match in matches:
        if args.levels is None:
            print(match)
            continue
        result = subprocess.run(["ffmpeg", "-nostats", "-hide_banner", "-i", "pipe:0" if archive else match,
                                 "-af", "ebur128=peak=true", "-f", "null", "-"],
                                input=archive.read(match) if archive else None, capture_output=True)
        report = result.stderr.decode(errors="replace").split("Summary:")[-1]
        stats = re.search(r"I:\s+(-?[\d.]+) LUFS.*Peak:\s+(-?[\d.]+) dBFS", report, re.S)
        if result.returncode or not stats:
            print("Unable to measure", match)
            continue
        loudness, peak = map(float, stats.groups())
        delta = args.levels - loudness
        print(f"{loudness:.1f} LUFS  gain {10 ** (delta / 20):.3f}  projected peak {peak + delta:.1f} dBFS  {match}")
else:
    if len(matches) != 1:
        parser.error(f"expected one match, got {len(matches)}. Refine the search.")
    if not re.fullmatch("[a-z0-9_-]+", args.name):
        parser.error("use lowercase letters, digits, hyphens or underscores")
    output = Path(__file__).resolve().parents[1] / "public" / "sounds" / (args.name + ".ogg")
    output.parent.mkdir(exist_ok=True)
    source = matches[0]
    print(source, "->", output)
    subprocess.run(["ffmpeg", "-v", "error", "-n", "-i", "pipe:0" if archive else source,
                    "-map", "0:a:0", "-map_metadata", "-1", "-ar", "48000",
                    "-c:a", "libvorbis", "-q:a", "5", str(output)],
                   input=archive.read(source) if archive else None, check=True)
