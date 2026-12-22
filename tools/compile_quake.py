"""Compile the user's MAP sources against QuadCompati v0.01 into local BSP29 assets."""
import concurrent.futures, re, shutil, subprocess, sys, tempfile, zipfile
from pathlib import Path
from struct import pack
from PIL import Image

root = Path(__file__).resolve().parents[1]/'public/data/Quake'
output = root/'id1/maps'
sources = zipfile.ZipFile(sys.argv[1])
textures = Path(sys.argv[2])/'texture-wads'
levels = {Path(n).stem.lower(): sources.read(n).decode('latin1') for n in sources.namelist()
          if re.fullmatch(r'(?:start|end|e\d+m\d+|dm\d+)\.map',n,re.I)}
output.mkdir(parents=True, exist_ok=True)
(output.parent/'gfx').mkdir(exist_ok=True)
for doc in ['gnu.txt','release_readme.txt']:
    (root/doc).write_bytes(sources.read(doc))
shutil.copy(textures.parent/'README.md',root/'QuadCompati.txt')

def miptex(name, image, palette):
    w,h = image.size
    idx = 40
    offsets, data = [], bytearray()
    for i in range(4):
        offsets.append(idx+len(data))
        mip = image.resize((w>>i,h>>i),Image.Resampling.BOX)
        data.extend(mip.quantize(palette=palette,dither=Image.Dither.NONE).tobytes())
    return pack('<16s6I',name.encode(),w,h,*offsets)+data

def make_wad(path):
    art = {}
    for p in sorted(textures.glob('*/*.png')):
        name=p.stem.lower().replace('star_','*').replace('plus_','+').removesuffix('_fbr')
        art[name]=Image.open(p).convert('RGB')
    # Use the common artwork palette, reserving 0 for transparency in the sky layer.
    sheet=Image.new('RGB',(64,64*len(art)))
    for i,im in enumerate(art.values()):
        sheet.paste(im.resize((64,64),Image.Resampling.NEAREST),(0,i*64))
    palette=Image.new('P',(1,1))
    palette.putpalette([0,0,0]+sheet.quantize(255).getpalette()[:765])
    (output.parent/'gfx/palette.lmp').write_bytes(bytes(palette.getpalette()))
    (output.parent/'gfx.wad').write_bytes(pack('<4sII',b'WAD2',0,12))
    wanted={m.lower() for level in levels.values() for m in re.findall(r'\)\s+(\S+)\s+[-.\d]+\s+[-.\d]+\s+[-.\d]+\s+[-.\d]+\s+[-.\d]+',level)}
    missing=wanted-art.keys()
    print('Neutral fallback textures:',sorted(missing),flush=True)
    for name in missing:
        art[name]=Image.new('RGB',(64,64),(91,83,75))
    data=bytearray()
    directory=bytearray()
    for name,image in art.items():
        lump=miptex(name,image,palette)
        directory.extend(pack('<III4B16s',12+len(data),len(lump),len(lump),68,0,0,0,name.encode()))
        data.extend(lump)
    path.write_bytes(pack('<4sII',b'WAD2',len(art),12+len(data))+data+directory)

def compile_level(name):
    source=re.sub(r'"wad"\s+"[^"]+"','"wad" "local.wad"',levels[name])
    (work/(name+'.map')).write_text(source,encoding='latin1')
    for command in [['qbsp','-nopercent',name+'.map'],['light','-threads','2','-minlight','45',name+'.bsp']]:
        result=subprocess.run(command,cwd=work,stdout=subprocess.PIPE,stderr=subprocess.STDOUT)
        if result.returncode:
            print(name, result.stdout[-500:],flush=True)
            return False
    shutil.copyfile(work/(name+'.bsp'),output/(name+'.bsp'))
    print('Built',name,flush=True)
    return True

with tempfile.TemporaryDirectory() as folder:
    work=Path(folder)
    make_wad(work/'local.wad')
    with concurrent.futures.ThreadPoolExecutor(max_workers=3) as pool:
        if not all(list(pool.map(compile_level,sys.argv[3:] or sorted(levels)))):
            sys.exit(1)
