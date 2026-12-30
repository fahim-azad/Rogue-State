import bpy
from pathlib import Path
folder=Path(__file__).resolve().parent
bpy.ops.wm.open_mainfile(filepath=str(folder/'DoorMotion.blend'))
s=bpy.context.scene
s.render.image_settings.file_format='FFMPEG'
s.render.ffmpeg.format='MPEG4';s.render.ffmpeg.codec='H264'
s.render.filepath=str(folder/'DoorMotion.mp4')
bpy.ops.render.render(animation=True)
