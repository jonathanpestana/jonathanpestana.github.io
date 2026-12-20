"""JP 01 / dimensions in mm. Run blender -b --factory-startup -P art/phone.py"""
import bpy
from math import cos, sin, pi
from pathlib import Path

bpy.ops.wm.read_factory_settings(use_empty=True)
out = Path(__file__).resolve().parent
scene = bpy.context.scene
scene.unit_settings.system='METRIC'
scene.unit_settings.length_unit='MILLIMETERS'
bpy.context.preferences.filepaths.save_version=0

def finish(name,c,mt=0,rough=.3):
    m = bpy.data.materials.new(name)
    m.diffuse_color=(*c,1)
    m.metallic=mt
    m.roughness=rough
    if not m.node_tree:
        m.use_nodes = True
    bs=m.node_tree.nodes.get("Principled BSDF")
    for key,val in [('Base Color',(*c,1)),('Metallic',mt),('Roughness',rough)]:
        bs.inputs[key].default_value=val
    return m

steel=finish('Satin',(.69,.56,.46),.91,.24)
trim=finish('Chrome',(.93,.82,.69),.94,.14)
seal=finish('Seal',(.012,.009,.008),.1,.27)
screen=finish('Panel',(.015,.013,.013),.29,.14)
lens=finish('Lens',(.006,.017,.038),.51,.1)
blue=finish('Coating',(.035,.08,.21),.47,.12)
highlight=finish('Pinlight',(.59,.77,.93),.2,.16)

def part(name,w,h,r,z,d,b,m,x=0,y=0,res=7,edge=3,side=0):
    """Lathe a continuous rounded rectangle. Local +Z faces the display glass."""
    rings=[]
    for i in range(edge+1):
        a=i/edge*pi/2
        rings.append((b*(1-sin(a)),-d/2+b*(1-cos(a))))
    rings += [(a,-k) for a,k in rings[::-1]]
    verts=[];faces=[]
    for inset,depth in rings:
        for k in range(4):
            cx=(1 if k in [0,3] else -1)*(w/2-r)
            cy=(1 if k in [0,1] else -1)*(h/2-r)
            for j in range(res+1):
                a=pi/2*(k+j/res)
                verts.append(((cx+(r-inset)*cos(a))*.001,(cy+(r-inset)*sin(a))*.001,depth*.001))
    n=4*(res+1)
    for i in range(len(rings)-1):
        for j in range(n):
            u=n*i+j;v=n*i+(j+1)%n
            faces.append((u,v,v+n,u+n))
    faces.append(tuple(range(n-1,-1,-1)))
    faces.append(tuple(range(len(verts)-n,len(verts))))
    mesh=bpy.data.meshes.new(name)
    mesh.from_pydata(verts,[],faces)
    mesh.update()
    o=bpy.data.objects.new(name,mesh)
    scene.collection.objects.link(o)
    o.location=(x*.001,y*.001,z*.001)
    o.rotation_euler.y=side*pi/2
    o.data.materials.append(m)
    for poly in mesh.polygons: poly.use_smooth=len(poly.vertices)==4
    uv=mesh.uv_layers.new(name='UVMap')
    for l in mesh.loops:
        vx,vy,_=verts[l.vertex_index]
        uv.data[l.index].uv=(vx*1000/w+.5,vy*1000/h+.5)
    return o


# Radii follow a common centre. Front tiers rise into the cover glass without coplanar caps.
part('Unibody',74,151,12.9,-.54,10.2,1.37,steel,res=40,edge=12)
part('Edge',73.82,150.82,12.81,3.53,2.33,1.15,trim,res=40,edge=10)
part('Insulator',71.87,148.87,11.835,4.63,.32,.145,seal,res=40)
part('Bezel',71.42,148.42,11.61,4.77,.34,.155,trim,res=40,edge=5)
part('Glass',70.82,147.82,11.31,4.935,.37,.18,seal,res=40,edge=4)
part('Display',68.8,145.8,10.3,5.13,.11,.047,screen,res=40)
part('Speaker',13.6,.38,.189,5.12,.13,.058,seal,0,73.62)
for i in range(29):
    part('Grille%02d'%i,.16,.16,.079,5.19,.035,.01,steel,(i-14)*.444,73.62,2,1)
# Nested optics with a black baffle, a blue anti-reflective ring and two specular pins.
for i,(diam,material) in enumerate([(3.72,seal),(3.44,steel),(3.34,seal),(2.67,lens),(2.37,seal),(1.86,blue),(1.55,lens),(1.11,seal)]):
    part('Optic%d'%i,diam,diam,diam*.499,5.205+i*.036,.05,.019,material,0,69.25,16,3)
part('Catchlight',.39,.25,.124,5.49,.036,.016,highlight,.39,69.59)
part('Glint',.22,.17,.084,5.49,.033,.014,blue,-.41,68.98)
# Milled button pockets, rounded polished rims and slightly recessed satin inserts.
keyrim=finish('KeyRim',(.85,.73,.64),.92,.18)
key=finish('Keys',(.76,.66,.56),.83,.21)
for i,(s,y,h) in enumerate([(1,53.5,9.32),(1,42.1,9.25),(1,30.5,10.15),(-1,44.4,9.65)]):
    for j,(w,dy,x,d,b,m) in enumerate([(3.88,.72,37.02,.33,.14,seal),(3.52,.28,37.45,.99,.43,keyrim),(2.69,-.54,37.925,.22,.092,key)]):
        part('Switch%d_%d'%(i,j),w,h+dy,w*.498,-.46,d,b,m,s*x,y,14,6,s)
# Bottom edge, visible at the opening angle.
for i in range(-6,7):
    if abs(i)<2: continue
    hole=part('Port_%d'%i,.82,.82,.409,0,.09,.03,seal,i*3.02+(2 if i>0 else -2),-75.493,6,2)
    hole.rotation_euler.x=pi/2
for i,(w,h,m) in enumerate([(9.1,3.32,trim),(8.54,2.83,seal),(6.3,.59,steel)]):
    port=part('USB_%d'%i,w,h,h*.49,0,.08,.034,m,0,-75.504-.059*i,10,2)
    port.rotation_euler.x=pi/2
for o in scene.objects:o.select_set(True)
bpy.ops.export_scene.gltf(filepath=str(out.parent/'public'/'jp01.glb'),export_format='GLB',use_selection=True,export_yup=True)
bpy.ops.object.select_all(action='DESELECT')
for x,y,z,e,u,v in [(.12,.05,.2,1.7,.035,.34),(-.16,.02,.08,2,.17,.31),(0,-.16,.02,.5,.22,.04)]:
    bpy.ops.object.light_add(type='AREA',location=(x,y,z))
    light=bpy.context.object
    light.rotation_euler=(-light.location).to_track_quat('-Z','Y').to_euler()
    light.data.energy=e; light.data.shape='RECTANGLE';light.data.size=u;light.data.size_y=v
bpy.ops.object.camera_add(location=(.13,-.06,.32))
scene.camera=bpy.context.object
scene.camera.rotation_euler=(-scene.camera.location).to_track_quat('-Z','Y').to_euler()
scene.camera.data.lens=64
scene.camera.data.clip_start=.001
scene.render.resolution_x=1200; scene.render.resolution_y=1500
for area in bpy.context.screen.areas:
    if area.type=='VIEW_3D':
        v=area.spaces.active
        v.region_3d.view_distance=.24
        v.region_3d.view_rotation=(1,0,0,0)
        v.region_3d.view_perspective='ORTHO'
        v.clip_start=.0001;v.shading.color_type='MATERIAL'
bpy.ops.wm.save_as_mainfile(filepath=str(out/'JP01.blend'),compress=True)
