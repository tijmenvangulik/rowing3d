"""Build original BSP29 render fixtures. These have no game logic, PVS or collision hulls."""
from pathlib import Path
from struct import pack
import math, random

ROOT = Path(__file__).resolve().parents[1]/'public/data/Canals/id1'

def write_map(name, warm):
    rng = random.Random(571 if warm else 739)
    lumps = [bytearray() for _ in range(15)]
    def put(i, fmt, *values):
        lumps[i].extend(pack('<'+fmt, *values))
    lumps[0].extend(b'{\n"classname" "worldspawn"\n}\n{\n"classname" "info_player_start"\n"origin" "0 0 34"\n}\n\0')
    colors = [0,4,8,12,16,20]
    put(2,'i',len(colors))
    for i in range(len(colors)):
        put(2,'i',4+len(colors)*4+i*(40+1360))
    for i,base in enumerate(colors):
        put(2,'16s6I',f'canal{i}'.encode(),32,32,40,1064,1320,1384)
        for size in [32,16,8,4]:
            for y in range(size):
                for x in range(size):
                    line = y%8==0 or (x+8*(y//8))%16==0
                    v = 0 if line else rng.choice([1,2,2,2,3])
                    if i==0: v = 1+int(math.sin(y*.43+x*.08)+rng.random()>.7)
                    put(2,'B',base+v+(0 if warm else 24))
    def face(points,material,shade):
        idx=len(lumps[7])//20
        coords=list(zip(*points))
        a,b=[j for j,axis in enumerate(coords) if min(axis)!=max(axis)]
        s,t=[0.]*4,[0.]*4
        s[a]=t[b]=.25
        put(6,'8f2I',*s,*t,material,0)
        length=math.prod(math.ceil(max(axis)/64)-math.floor(min(axis)/64)+1 for axis in [coords[a],coords[b]])
        put(7,'2Hi2H4BI',0,0,4*idx,4,idx,0,255,255,255,len(lumps[8]))
        lumps[8].extend(bytes([shade])*length)
        for n,p in enumerate(points):
            put(3,'3f',*p)
            put(12,'2H',idx*4+n,idx*4+(n+1)%4)
            put(13,'i',idx*4+n)
    def box(x,y,z,w,d,h,mat):
        # North, west and elevation in metres.
        pts=[tuple(round(c*32) for c in (x+w*(i&1), y+d*((i>>1)&1), z+h*((i>>2)&1))) for i in range(8)]
        for side,shade in zip(['0231','4576','0154','2673','0462','1375'],[66,133,93,77,110,84]):
            face([pts[int(n)] for n in reversed(side)],mat,shade)
    box(-20,-22,-1,222,44,1,0)
    box(-20,-22,22,222,44,1,5)
    for x in [-20,199]: box(x,-22,0,1,44,22,2)
    for side in [-1,1]:
        box(-20,side*20-1,0,220,2,22,1)
        for i in range(19):
            x=i*11-11
            height=8+(i%4)*2 if warm else 16
            y=side*(15 if warm else 16)
            box(x,y-1,0,3,2,height,2)
            box(x-.4,y-1.35,0,3.8,2.7,1,3)
            box(x-.4,y-1.35,height-1,3.8,2.7,1,3)
            box(x+.7,y-1.1,3,1.6,2.2,3,4)
            if not warm or i%3==0:
                box(x,-17,height,3,34,1,3)
                box(x+1,-16,height-.2,1,32,.2,4)
    for x in [54,137]:
        box(x-10,-4,0,20,8,2,3)
        for i in range(-1,2):
            box(x+6*i-1,-2,2,2,4,10+i*2,1)
            box(x+6*i-1.1,-2.1,8+i*2,2.2,4.2,1,4)
    put(14,'9f7i',-640,-704,-32,6500,704,736,0,0,0,0,0,0,0,0,0,len(lumps[7])//20)
    data=bytearray(124)
    data[:4]=pack('<I',29)
    for i,lump in enumerate(lumps):
        data.extend(bytes(-len(data)%4))
        data[4+8*i:12+8*i]=pack('<2I',len(data),len(lump))
        data.extend(lump)
    (ROOT/'maps'/f'{name}.bsp').write_bytes(data)

if __name__=='__main__':
    for sub in ('gfx','maps'): (ROOT/sub).mkdir(parents=True,exist_ok=True)
    shades=['226786','8c5243','cf8154','633e47','ffc774','38365c','164056','314866','628598','31425c','64e8ea','112141']
    pal=bytearray()
    for col in shades:
        for f in (.66,.9,1,1.09): pal.extend(min(255,int(c*f)) for c in bytes.fromhex(col))
    (ROOT/'gfx/palette.lmp').write_bytes(pal.ljust(768,b'\0'))
    (ROOT/'gfx.wad').write_bytes(pack('<4sII',b'WAD2',0,12))
    write_map('ember', True)
    write_map('tidal', False)
