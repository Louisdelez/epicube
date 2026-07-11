import sys, nbtlib
def decode_varint(bs):
    out=[]; i=0; n=len(bs)
    while i<n:
        val=0; shift=0
        while True:
            b=bs[i]&0xff; i+=1
            val|=(b&0x7f)<<shift
            if not (b&0x80): break
            shift+=7
        out.append(val)
    return out
SKIP={'air','cave_air','void_air'}
def convert(path, ox,oy,oz):
    sch=nbtlib.load(path)['Schematic']
    W,H,L=int(sch['Width']),int(sch['Height']),int(sch['Length'])
    pal={int(v):str(k) for k,v in sch['Blocks']['Palette'].items()}
    data=decode_varint(bytes((x&0xff) for x in sch['Blocks']['Data']))
    cmds=[]
    for y in range(H):
        for z in range(L):
            x=0
            base=(y*L+z)*W
            while x<W:
                idx=data[base+x]; bs=pal[idx]
                name=bs.split('[')[0].replace('minecraft:','')
                if name in SKIP: x+=1; continue
                x2=x
                while x2+1<W and data[base+x2+1]==idx: x2+=1
                X1,X2,Y,Z=ox+x,ox+x2,oy+y,oz+z
                cmds.append(f'fill {X1} {Y} {Z} {X2} {Y} {Z} {bs}' if x2>x else f'setblock {X1} {Y} {Z} {bs}')
                x=x2+1
    return cmds,(W,H,L)
if __name__=='__main__':
    path,name,ox,oy,oz=sys.argv[1],sys.argv[2],int(sys.argv[3]),int(sys.argv[4]),int(sys.argv[5])
    cmds,dim=convert(path,ox,oy,oz)
    open(f'/tmp/citydp/data/epicube/function/{name}.mcfunction','w').write('\n'.join(cmds)+'\n')
    print(f'{name}: {len(cmds)} cmds, dims {dim} at ({ox},{oy},{oz})')
