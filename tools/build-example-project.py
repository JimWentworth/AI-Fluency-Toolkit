"""Build the review-only example project ZIP from maintained source files.
Run: python tools/build-example-project.py
Regenerate preview with node tasks/asynchronous-training/example-project/render.mjs first.
"""
import json
from pathlib import Path
from zipfile import ZipFile, ZIP_STORED, ZipInfo
root = Path(__file__).resolve().parents[1]
project = root / "tasks/asynchronous-training/example-project/"
manifest = json.loads((project / "PACKAGE-MANIFEST.json").read_text(encoding="utf-8"))
paths = {name: project / name for name in manifest["project_files"]}
paths.update({"shared/" + name: root / name for name in manifest["shared_files"]})
output = root / "downloads/ai-fluency-example-project-v0.1.zip"
output.parent.mkdir(parents=True, exist_ok=True)
with ZipFile(output, "w", compression=ZIP_STORED) as archive:
    for name, source in sorted(paths.items()):
        entry = ZipInfo("ai-fluency-example-project/" + name, (2026, 12, 6, 0, 0, 0))
        entry.compress_type = ZIP_STORED
        archive.writestr(entry, source.read_bytes())
with ZipFile(output) as archive:
    assert archive.testzip() is None
    assert len(archive.namelist()) == len(paths)
print(output, len(paths), "files; ZIP integrity verified")
