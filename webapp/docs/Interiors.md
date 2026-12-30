# Palmera interiors

[Open the Blender file](../Blend%20Files/Expansion/PalmeraInteriors.blend) or [look up a building](../Blend%20Files/Expansion/InteriorRegister.csv).

## Inspect a building in Blender

1. The file opens on a furnished two-apartment cutaway. In the Scene dropdown select **Palmera | Interior library**.
2. Find a collection by number from the CSV. Its children are individual levels. Ground is 0. Level −1 is a service basement. Hide higher levels and the top Roof object to inspect a lower level. Select the floor meshes and press Numpad . to frame the selection.
3. In Object Properties, open Custom Properties on a **Door** or **Exit** and adjust **Slide** from 0 to 1. The left and right lift leaves respond to **Level** on the building’s **Lift controls** empty. Set that value to a floor number. Fractional values place the car between stops. Room panels use independent properties.
4. The opening cutaway is a separate demonstration scene. The interiors are staged away from the unchanged outdoor city. The register provides the corresponding exterior coordinates. Linked meshes share edits. Make a single-user copy of mesh data before changing a shared room at one address.

## Walk through the browser version

At a green entrance press **E**. Walk up to a room door and press **E** or **B** to slide it. Stand clear when closing a door. Inside a flat the rear doors lead to a bedroom and bathroom. Commercial units have different combinations of stockrooms, service rooms and restrooms. The lift and stairs are beyond the central hall.

- Walk into the lift. Press **E** to go up or **B** to go down one stop. Turn around and walk out when the doors reopen.
- At the stairs enter from the left landing to ascend or the right landing to descend, facing the lift from the hall.
- Return to the green exit on G and press **E** to leave. The exterior uses a room transition. It is not possible to see the interior through an exterior window.

## Scope and regeneration

The 411 registered entrances have 1,545 levels, including 113 added service basements. The library uses 37 combinations of paired room modules and finishes. It includes 1,850 furnished flat units, two per residential floor, with 9,270 sliding room doors across all uses. Floor counts and uses are inferred from exterior heights and address labels with overrides for landmarks. Interior dimensions are standardized for circulation and do not match each building shell exactly. The Blender models use beveled edges. The browser draws lighter instanced geometry from the same placement records. There are no new city blocks, vehicles or people.

Run `node tests/access.cjs` to refresh the entrance register from the game. Run Blender in background mode on `Blend Files/Expansion/interiors.py` to regenerate the library, CSV and game plan data. Run `interior_review.py` in Blender to check the saved scene and render sample rooms. Run `node tests/interiors.cjs` for room-door and circulation checks, then `npm run build` and `python tests/downtown_browser.py` for the browser route. Browser tests cover a representative pharmacy and automated traversal covers all registered addresses. Every address has not been manually inspected.

