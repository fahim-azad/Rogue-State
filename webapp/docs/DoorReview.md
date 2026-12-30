# Palmera door review

Open PalmeraDoors.blend for the working city. The old PalmeraWalk file and its review scene remain intact. In Object Properties, set Open between 0 and 1. The property drives position directly. For playback, key the property at both ends and use linear key interpolation. The driver eases the motion with a cubic smoothstep.

DoorMotion.blend demonstrates the living room entry in house 002. At 24 fps the door opens from frame 7 to 35, stays open through 49 and closes by 79. Only the demo has timed keyframes. There is no proximity trigger, hand interaction or automatic obstruction sensing. The lever is rigid. The game files have not changed.

6,831 room panels swing through 90 degrees. Clearance selection uses the layout boxes in interiorPlans.json. The other 1,707 room panels slide with shallow pulls. Pocket interiors and rollers are not modeled. The 407 exterior panels still slide. Lift doors remain controlled by the Level property.

DoorReview.blend uses the numbered camera positions from DoorIndex.csv. Arrow keys step between viewpoints. This is a series of camera cuts. Inspection.csv identifies the renders visually examined and the version used. The room type called washroom may contain laundry equipment. Frames for each address include secondary levels before the street view in some layouts.

hinge_checks.json contains sampled clearances, lift stops and door checks. The test compares displacement or rotation at 0.25, 0.5, 0.75 and 1 with the intended curve and checks return to the original transform. It does not measure every possible contact during motion or guarantee complete pedestrian clearance.

Build order from Blend Files/Expansion using headless Blender is hinge_build.py, hinge_check.py and hinge_camera.py. For the demo run swing.py followed by swing_video.py. These replace the new outputs.
