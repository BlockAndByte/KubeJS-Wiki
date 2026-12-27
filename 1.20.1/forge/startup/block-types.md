---
title: "Choose a block type"
topic_id: core.startup.block-types
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-types.example1
---

Save the following script before starting Minecraft. Restart after changing startup scripts.

`kubejs/startup_scripts/block-types.js`

## Syntax

`event.create(id, type)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'trial_slab'` | The registry name for the new entry. |
| `type` | `'slab'` | Selects the builder type. |

`event.create(id, type).ticksToStayPressed(ticksToStayPressed).arrowsCanPress(enabled)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'trial_button'` | The registry name for the new entry. |
| `type` | `'button'` | Selects the builder type. |
| `ticksToStayPressed` | `12` | Number of ticks before the pressed button releases. |
| `enabled` | `true` | Controls whether an arrow can press this button. |

`event.create(id, type).age(age).crop(item).dropSeed(enabled)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'trial_crop'` | The registry name for the new entry. |
| `type` | `'crop'` | Selects the builder type. |
| `age` | `3` | Highest growth stage to register for the crop. |
| `item` | `'minecraft:carrot'` | Item harvested from the crop. |
| `enabled` | `false` | Controls whether the crop drops seeds. |

## Example

```javascript
// The ID selects the registry. The function adds entries to it.
StartupEvents.registry('block', event => {
	// The first argument names the entry. The second selects its builder.
	event.create('trial_slab', 'slab')
	// The first argument names the entry. The second selects its builder.
	event.create('trial_stairs', 'stairs')
	// The first argument names the entry. The second selects its builder.
	event.create('trial_fence', 'fence')
	// The first argument names the entry. The second selects its builder.
	event.create('trial_wall', 'wall')
	// The first argument names the entry. The second selects its builder.
	event.create('trial_fence_gate', 'fence_gate')
	// The first argument names the entry. The second selects its builder.
	event.create('trial_pressure_plate', 'pressure_plate')
	// The first argument names the entry. The second selects its builder.
	event.create('trial_button', 'button').ticksToStayPressed(12).arrowsCanPress(true)
	// The first argument names the entry. The second selects its builder.
	event.create('trial_falling', 'falling')
	// The first argument names the entry. The second selects its builder.
	event.create('trial_crop', 'crop').age(3).crop('minecraft:carrot').dropSeed(false)
	// The first argument names the entry. The second selects its builder.
	event.create('trial_cardinal', 'cardinal')
	// The first argument names the entry. The second selects its builder.
	event.create('trial_carpet', 'carpet')
})
```

### Example with optional settings

Replace `event.create('trial_button', 'button')` with the following expression. Keep the rest of the chain in place.

`event.create('trial_button', 'button').hardness(2).resistance(6)`

- `.hardness(2)` Sets the mining hardness to 2.
- `.resistance(6)` Sets blast resistance to 6.

## What it does

Use the type as the second argument of `event.create` in the block registry. The registered state counts were slab 6, stairs 80, fence 32, wall 324, fence gate 32, pressure plate 2, button 24, falling 1, crop 4, cardinal 4 and carpet 1. The crop used a maximum age of three. An arrow pressed a button configured with `arrowsCanPress(true)` and left the control button off. With `ticksToStayPressed(12)`, the first button released exactly 12 server ticks later. The generated carpet model used red wool, and the wall models used stone. Both checks read the model files in memory. The basic block builder returned the same block after transformation and generated a block model under the registered ID.
