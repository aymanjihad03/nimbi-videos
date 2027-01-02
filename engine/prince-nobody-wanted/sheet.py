import sys,glob
from PIL import Image,ImageDraw
d,o,c,w=sys.argv[1],sys.argv[2],int(sys.argv[3]),int(sys.argv[4]);f=sorted(glob.glob(d+'/*.jpg'));h=w*16//9
S=Image.new('RGB',(c*w,-(-len(f)//c)*h))
for i,x in enumerate(f):
  m=Image.open(x).resize((w,h));ImageDraw.Draw(m).text((4,4),x.split('/')[-1][:-4],fill='white',stroke_width=2,stroke_fill='black');S.paste(m,(i%c*w,i//c*h))
S.save(o,quality=88)
