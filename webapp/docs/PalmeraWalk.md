# Palmera interior review

The Blender files and reports are in `Blend Files/Expansion`. The earlier PalmeraFitted scene is preserved.

- **PalmeraWalk.blend** contains the revised city. Set Open on Street door and Room objects from 0 to 1. Use Level on each numbered Controls object for the lift.
- **RoomReview.blend** opens with the doors open and the eye-level camera active. Use the arrow keys to step one viewpoint at a time. Each frame is a separate position. The camera cuts between rooms and does not simulate continuous walking. Numpad 0 returns to the camera. The original game data is unchanged.
- **RoomIndex.csv** lists each camera frame, floor, layout and Blender position. The term washroom identifies the small side room in the floor plan. Some layouts use it for laundry or utility equipment instead.
- **WalkRegister.csv** gives each address's frame range and sampled renders. Rendered frames and room views are different counts.
- **walk_checks.json** records the Blender geometry tests. Rays sample routes at 0.48 and 1.60 metres through the furnished front rooms and into the rear and utility rooms. They follow the aisle beside tables. Other tests sample doorways, stair headroom, top landings and glazing. Lift positions and landing leaf offsets are evaluated at each stop. The lighthouse and parking deck use custom layouts with separate entrance and lift tests. Point samples cannot certify full body clearance.
- **walkplan.json** stores the window rectangles and floor heights. The final field in each window is 2 for a new side window. Opaque infill replaces identified decorative glazing on the original building envelopes. The selection uses material names, vertex colors, size and position. Some legacy details may remain. No exhaustive visual review is implied.

To reproduce from the project folder, run Blender in background mode with --factory-startup --python-exit-code 1 -P and the corresponding script in this order. Run walk_shells.py, walk_build.py, walk_check.py, walk_camera.py, walk_frames.py and walk_views.py. Finally run walk_register.py with Python. These scripts replace the review outputs. Render lights are temporary.
