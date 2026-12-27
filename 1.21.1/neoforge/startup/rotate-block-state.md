---
title: "Rotate and mirror a block state"
topic_id: core.startup.rotate-block-state
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.rotate-block-state.example1
---

Save this in `kubejs/startup_scripts/rotate-block-state.js`. Restart Minecraft and open a world.

## Syntax

`event.create(id).property(facing).defaultState(callback).rotateState(callback).mirrorState(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'compass_block'` | Registry name for the new entry. |
| `facing` | `facing` | State property to add to the block. |
| `defaultState.callback` | `state => { … }` | Function invoked by `defaultState`. |
| `rotateState.callback` | `state => { … }` | Function invoked by `rotateState`. |
| `mirrorState.callback` | `state => { … }` | Function invoked by `mirrorState`. |

Use `block.mirrorState(callback)` for mirroring. `facing` is the horizontal direction property. Each callback reads the current direction and writes the transformed direction back to the state.

## Example

```javascript
// Register a block that faces north by default.
StartupEvents.registry('block', event => {
	// Reuse the horizontal facing property in both callbacks.
	const facing = BlockProperties.HORIZONTAL_FACING

	// Set the starting direction and respond to rotations and mirrors.
	event.create('compass_block')
		.property(facing)
		// Set the facing property to north.
		.defaultState(state => state.set(facing, 'north'))
		// Set the facing property to the rotated direction.
		.rotateState(state => state.setValue(facing, state.rotate(state.get(facing))))
		// Set the facing property to the mirrored direction.
		.mirrorState(state => state.setValue(facing, state.mirror(state.get(facing))))
})
```

### Example with optional settings

Replace `event.create('compass_block')` with the following expression. Keep the rest of the chain in place.

`event.create('compass_block').hardness(2).resistance(6).soundType('wood').lightLevel(0.6)`

- `.hardness(2)` Sets the mining hardness to 2.
- `.resistance(6)` Sets blast resistance to 6.
- `.soundType('wood')` Uses wood sounds.
- `.lightLevel(0.6)` Sets the light level to 0.6 on the builder’s fractional scale.

## What it does

The compass block starts facing north. A clockwise quarter turn produced east, and mirroring the original state left to right produced south. The original state stayed north.
