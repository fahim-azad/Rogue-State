# Palmera map review

The [multi-room interior library and controls](Interiors.md) supersede the original single-room setup below.

Open [the combined scene](../Blend%20Files/Expansion/PalmeraConnected.blend) or run the browser build for interaction. The review keeps the existing city footprint. [City overview](../Blend%20Files/Expansion/CityReview.png)

## Findings and changes

| Location | Finding | Change and check |
| --- | --- | --- |
| Vista Hills | The building filter included long, narrow fence panels. | Added a depth threshold. These remain solid props. |
| Harbor | Buildings inherited the prop category and had no usable entrance. | Classified substantial footprints separately. Included the small harbor tower. |
| Citywide | Closed exterior models blocked entry. | Assigned one entrance per eligible solid building footprint. The [door register](../Blend%20Files/Expansion/doorAudit.json) stores façade normal, position, ground height and label. |
| Pharmacy fronts | Original door hardware projected through the new panel. | Moved the interactive door forward and added a backing and jambs. [Exterior](../Blend%20Files/Expansion/Pharmacy.png) |
| Cypress, Palmera and Ocean crossings | The combined Blender file lacked the three river arches. The browser approach planes continued past their road joins. | Reused the local bridge meshes, shortened the browser approaches and connected the Blender road ends. [Bridge](../Blend%20Files/Expansion/BridgeCheck.png) |
| River approaches | Parts of paved approaches returned grass. Terrain could cover the river channel. | Aligned the surface classification and lowered the underlying channel. Checked 2,535 lane and centerline points. |
| Union | Two passenger tracks ended at buffers against a continuous retaining wall. | Removed the north stops and opened the wall. Kept the freight sidings and south terminal stops. |
| Ridge tunnel | Terrain and trees obstructed the portal openings. | Cleared vegetation and cut the terrain mesh at each end. [Portal view](../Blend%20Files/Expansion/UnionApproach.png) |
| East Ridge | Proposed elevated piers crossed road lanes. | Moved the supports and added offset beams and collision footprints. Added an automated road and building overlap check. |
| Airport line | No onward connection or station selection. | Added two rail alignments, East Ridge and Northgate Airport stops, map lines, stop signs and direct transfers. [Line view](../Blend%20Files/Expansion/RailConnection.png) |
| Map and controls | East Ridge and Vista labels were displaced. Door commands could be lost between fixed updates. | Moved labels and queued keyboard and touch commands until a simulation step. |

## Using the new features

Approach a green entrance. **B** toggles its sliding panel. **E** opens the door and switches to a furnished first-person room. Use WASD and mouse look or touch controls. Return to the green exit and press **E**. The position outdoors is preserved. [Pharmacy room](../Blend%20Files/Expansion/PharmacyInterior.png)

At the boarding signs, **E** selects the next station and **B** selects the other station. Union is at (547, 120), East Ridge at (546, -312) and Northgate Airport at (285, -422) in game X/Z. The airport stop is on the eastern side of the airport district. Transfers are instant. No train, people or vehicles were added.

## Verification and limits

- The 411 entries correspond to solid footprints of at least 5 by 5 meters and at least 2 meters high classified as buildings. Open-air stalls, existing walk-through spaces, scenery, containers and thin walls do not receive separate rooms. The register does not count individual apartment units. Some uses and façade sides are inferred.
- Blender contains the exterior geometry. Door animation and room movement run in the browser. Rooms use shared layouts with separate local coordinates. They are not full floor-by-floor reconstructions. The exterior remains solid and the open panel is a transition point.
- `node tests/access.cjs` checks every registered door, opening and closing, room movement and exit, both travel choices at all stops, track grades and the bridge approaches.
- `node tests/connectivity.cjs` checks reachability on a one-meter 2D grid with water and collider exclusions. It does not model all slopes, camera visibility or every decorative mesh.
- `npm run build` followed by `python tests/downtown_browser.py` tests model loading, WebGL, signal phases and a pharmacy round trip.
- The review combines visual samples with automated checks. It cannot establish that every individual façade, decorative object, roof or terrain seam is free of clipping.

