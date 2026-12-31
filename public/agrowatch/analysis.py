"""Reproducible, descriptive crop-season comparison from the published CSVs."""
from pathlib import Path
import argparse, hashlib, json
from itertools import permutations
import numpy as np
import pandas as pd

YEARS = [2020, 2021, 2022, 2023]
WEEKS = list(range(5, 36))
COLS = [f"ndvi_{w}" for w in WEEKS]
CORE = [f"ndvi_{w}" for w in range(12, 36)]
CROPS = {2:"Spring barley",3:"Oats",4:"Winter wheat",5:"Spring wheat",7:"Winter triticale",8:"Rye",9:"Maize",13:"Mixed cereals / legumes",20:"Winter rapeseed",45:"Table potatoes"}
SOURCE_COMMIT = '81679eed378f59588dece13c9e9e841be8d0c5c1'
SHA = {
2020:"99eeb34b9553af6c9350160322f361e01be9078d0fadfe2add1626379371aea0",
2021:"9e73ac4829aba9f8b384c3bd9327efd5465bd5e451d2eb860e765fa31492c565",
2022:"b4c199c9161a04661a6853c183f83d0ce02a146f4bb108da264f8ca0ac2b201f",
2023:"e9187a4542577c776f2dabfa15895c514f87bf266030ed385b79d02e71b10803"}

def load(data_dir):
    parts = []
    audit = {}
    for year in YEARS:
        path = data_dir / f"combined_sar_ndvi_{year}.csv"
        sha = hashlib.sha256(path.read_bytes()).hexdigest()
        if sha != SHA[year]:
            raise ValueError(f"{year}: file checksum differs from the verified source")
        d = pd.read_csv(path, dtype={"blockid": str}, usecols=["blockid","grdkod_mar",*COLS])
        if d.blockid.isna().any() or d.grdkod_mar.isna().any():
            raise ValueError(f"{year}: missing identifiers")
        if not set(d.grdkod_mar).issubset(CROPS):
            raise ValueError(f"{year}: unexpected crop code")
        if ((d[COLS] < -1) | (d[COLS] > 1)).any().any():
            raise ValueError(f"{year}: NDVI outside physical bounds")
        audit[str(year)] = {"rows":len(d),"missingByWeek":d[COLS].isna().sum().astype(int).tolist(),
                            "repeatBlockCropRows":int(d.duplicated(["blockid","grdkod_mar"]).sum()),
                            "sha256":sha}
        d["year"] = year
        parts.append(d)
    return pd.concat(parts,ignore_index=True),audit

def rounded(x):
    return round(float(x), 5) if pd.notna(x) else None

def summarize(rows, audit):
    # Equal weight per block-year-crop, not per source row; a block may contain multiple parcels.
    blocks = rows.groupby(["year","grdkod_mar","blockid"], sort=True)[COLS].mean()
    core = blocks[CORE].dropna().mean(axis=1)
    groups = {}
    pairs = {}
    for code in sorted(CROPS):
        groups[str(code)] = {}
        pairs[str(code)] = {}
        yearly = {}
        for year in YEARS:
            b = blocks.loc[(year,code)]
            s = core.loc[(year,code)]
            yearly[year] = s
            median = b.median()
            peak = median[CORE].idxmax()
            groups[str(code)][str(year)] = {
                "rows":int(((rows.year==year)&(rows.grdkod_mar==code)).sum()),
                "blocks":len(b),"completeBlocks":len(s),
                "median":[rounded(v) for v in median],
                "q25":[rounded(v) for v in b.quantile(.25)],
                "q75":[rounded(v) for v in b.quantile(.75)],
                "coverage":b.notna().sum().astype(int).tolist(),
                "seasonalMean":rounded(s.mean()),"peak":rounded(median[peak]),"peakWeek":int(peak.split("_")[1]),
            }
        for base,year in permutations(YEARS,2):
            comparison = pd.concat([yearly[base].rename("base"),yearly[year].rename("selected")], axis=1, join="inner").dropna()
            delta = comparison.selected-comparison.base
            pairs[str(code)][f"{base}-{year}"] = {"n":len(delta),"mean":rounded(delta.mean()),
                        "median":rounded(delta.median()),"q25":rounded(delta.quantile(.25)),
                        "q75":rounded(delta.quantile(.75)),"negative":int((delta<0).sum())}
    return {"years":YEARS,"weeks":WEEKS,"coreWeeks":[12,35],"crops":{str(k):v for k,v in CROPS.items()},
            "rows":len(rows),"blockCropYearCount":len(blocks),"completeCoreCount":len(core),
            "audit":audit,"groups":groups,"pairs":pairs,"sourceCommit":SOURCE_COMMIT}

def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--data-dir",type=Path,default=Path(__file__).parent/"data")
    parser.add_argument("--output",type=Path,default=Path(__file__).parent/"web/data.json")
    args=parser.parse_args()
    rows,audit=load(args.data_dir)
    result=summarize(rows,audit)
    args.output.parent.mkdir(exist_ok=True,parents=True)
    args.output.write_text(json.dumps(result,allow_nan=False,separators=(",",":"))+"\n")
    print(f"{result['rows']:,} rows; {result['blockCropYearCount']:,} block-year-crop units; {result['completeCoreCount']:,} complete comparable units")
    for code in [2,4,7,9,20]:
        a,b=result['groups'][str(code)]['2020'],result['groups'][str(code)]['2023']
        p=result['pairs'][str(code)]['2020-2023']
        print(CROPS[code], "2020",a['seasonalMean'],"2023",b['seasonalMean'],"peaks",a['peakWeek'],b['peakWeek'],"matched",p)
if __name__=="__main__":
    main()
