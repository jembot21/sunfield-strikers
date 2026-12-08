"""Cairo adapter for the game's Canvas draw calls; previews only, not browser captures."""
import ctypes as C
import ctypes.util
import json
import math
import sys
from PIL import Image

lib = C.CDLL(ctypes.util.find_library('cairo'))
def bind(name, result, *args):
    fn = getattr(lib, 'cairo_' + name)
    fn.restype, fn.argtypes = result, args
    return fn
ptr, num, integer = C.c_void_p, C.c_double, C.c_int
surface = bind('image_surface_create', ptr, integer, integer, integer)(0, 1280, 800)
ctx = bind('create', ptr, ptr)(surface)
def call(name, *args):
    types = [integer if isinstance(v, int) and name in ['set_line_cap', 'select_font_face'] else num for v in args]
    return bind(name, None, ptr, *types)(ctx, *args)
state = {'fillStyle':'#000000', 'strokeStyle':'#000000', 'lineWidth':1, 'font':'16px Arial', 'textAlign':'left', 'lineCap':'butt'}
stack = []
def color(value):
    if value.startswith('#'):
        raw=value[1:]
        if len(raw)==3: raw=''.join(x*2 for x in raw)
        if len(raw)==6: raw+='ff'
        return tuple(int(raw[i:i+2],16)/255 for i in range(0,8,2))
    if value.startswith('rgba'):
        a=value[5:-1].split(','); return tuple(float(x)/255 for x in a[:3])+(float(a[3]),)
    return (1,1,1,1)
def source(key): call('set_source_rgba',*color(state[key]))
def draw(stroke=False):
    source('strokeStyle' if stroke else 'fillStyle')
    if stroke:
        call('set_line_width',state['lineWidth']);call('set_line_cap',1 if state['lineCap']=='round' else 0)
    call('stroke_preserve' if stroke else 'fill_preserve')
def rect(x,y,w,h): call('rectangle',x,y,w,h)
def arc(x,y,r,a,b,ccw=False):call('arc_negative' if ccw else 'arc',x,y,r,a,b)
class Extents(C.Structure):
    _fields_=[(x,num) for x in ['xb','yb','width','height','advance','yadvance']]
for op,*args in json.load(open(sys.argv[1])):
    if op=='set':state[args[0]]=args[1]
    elif op=='save':stack.append(state.copy());call('save')
    elif op=='restore':state=stack.pop();call('restore')
    elif op=='translate':call('translate',*args)
    elif op=='rotate':call('rotate',*args)
    elif op=='scale':call('scale',*args)
    elif op=='beginPath':call('new_path')
    elif op=='closePath':call('close_path')
    elif op=='moveTo':call('move_to',*args)
    elif op=='lineTo':call('line_to',*args)
    elif op=='arc':arc(*args)
    elif op=='ellipse':
        x,y,rx,ry,rot,a,b,*rest=args
        call('save');call('translate',x,y);call('rotate',rot);call('scale',rx,ry);arc(0,0,1,a,b,*rest);call('restore')
    elif op=='roundRect':
        x,y,w,h,r=args;r=min(r,w/2,h/2)
        call('new_sub_path')
        for cx,cy,a in [(x+w-r,y+r,-math.pi/2),(x+w-r,y+h-r,0),(x+r,y+h-r,math.pi/2),(x+r,y+r,math.pi)]:arc(cx,cy,r,a,a+math.pi/2)
        call('close_path')
    elif op in ['fill','stroke']:draw(op=='stroke')
    elif op in ['fillRect','strokeRect']:
        # Immediate rectangles must not alter the current Canvas path.
        path=bind('copy_path',ptr,ptr)(ctx);call('new_path');rect(*args);draw(op=='strokeRect');call('new_path')
        bind('append_path',None,ptr,ptr)(ctx,path);bind('path_destroy',None,ptr)(path)
    elif op=='fillText':
        string,x,y=args;font=state['font'];size=float(font.split('px')[0].split()[-1]);family=b'DejaVu Serif' if 'Georgia' in font else b'DejaVu Sans';weight=1 if any(w in font for w in ['bold','600','700','800','900']) else 0
        bind('select_font_face',None,ptr,C.c_char_p,integer,integer)(ctx,family,0,weight);call('set_font_size',size)
        encoded=str(string).encode();ext=Extents();bind('text_extents',None,ptr,C.c_char_p,C.POINTER(Extents))(ctx,encoded,C.byref(ext))
        if state['textAlign']=='center':x-=ext.advance/2
        elif state['textAlign']=='right':x-=ext.advance
        source('fillStyle');call('move_to',x,y);bind('show_text',None,ptr,C.c_char_p)(ctx,encoded)
bind('surface_write_to_png',integer,ptr,C.c_char_p)(surface,b'/tmp/sunfield-preview.png')
Image.open('/tmp/sunfield-preview.png').convert('RGB').save(sys.argv[2],quality=85,optimize=True)
print(sys.argv[2])
