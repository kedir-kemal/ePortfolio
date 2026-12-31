"""Download exact source CSVs from the pinned public GitHub commit."""
from pathlib import Path
from urllib.request import urlretrieve
import hashlib
from analysis import SHA, SOURCE_COMMIT

folder=Path(__file__).parent/"data"
folder.mkdir(exist_ok=True)
for year,expected in SHA.items():
    name=f"combined_sar_ndvi_{year}.csv"
    path=folder/name
    if not path.exists():
        urlretrieve(f"https://raw.githubusercontent.com/abodi99/Crop-type-classification/{SOURCE_COMMIT}/{name}",path)
    if hashlib.sha256(path.read_bytes()).hexdigest()!=expected:
        raise ValueError(f"Checksum mismatch: {path}")
    print(f"Verified {name}")
