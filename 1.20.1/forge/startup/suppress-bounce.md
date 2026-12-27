---
title: "Check whether an entity suppresses bouncing"
topic_id: core.startup.suppress-bounce
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.suppress-bounce.example1
---

Save the following script before starting Minecraft. Restart after changing startup scripts.

`kubejs/startup_scripts/suppress-bounce.js`

Use one registration per block ID. Other examples reuse the same ID with different settings.

## Syntax

`ctx.isSuppressingBounce()`

Reads the entity’s bounce suppression state while stepping on the block.

## Example

```javascript
// The ID selects the registry. The function adds entries to it.
StartupEvents.registry('block', event => {
	event
		.create('old_tile')
		.material('metal')
		.setWaterlogged(true)
		.setWaterlogged(false)
		.transparent(true)
		.steppedOn(ctx => {
			// Read persistent data for the stepping entity.
			const tag = ctx.entity.persistentData
			// Store the integer under the specified key.
			tag.putInt('steps', tag.getInt('steps') + (ctx.isSuppressingBounce() ? 2 : 1))
		})
})
```

### Example with optional settings

Replace `event.create('old_tile')` with the following expression. Keep the rest of the chain in place.

`event.create('old_tile').hardness(2).resistance(6).soundType('wood').lightLevel(0.6)`

- `.hardness(2)` Sets the mining hardness to 2.
- `.resistance(6)` Sets blast resistance to 6.
- `.soundType('wood')` Uses wood sounds.
- `.lightLevel(0.6)` Sets the light level to 0.6 on the builder’s fractional scale.

## What it does

The steppedOn callback returned false from `ctx.isSuppressingBounce()` for an ordinary step and true when the pig's shift flag was set. The same step context reported false for a standing pig and true when it crouched. It retained the original entity, position, level and block state.
