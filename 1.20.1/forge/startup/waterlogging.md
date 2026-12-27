---
title: "Set waterlogging during placement"
topic_id: core.startup.waterlogging
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.waterlogging.example1
---

Save this in `kubejs/startup_scripts/waterlogging.js`. Restart the server.

Use one registration per block ID. Other examples reuse the same ID with different settings.

## Syntax

`event.create(id).waterlogged().placementState(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'grate'` | Registry name for the new entry. |
| `callback` | `ctx => { … }` | Returns the state used when this block is placed. |

`ctx.waterlogged()`

`.waterlogged()` adds the property. `ctx.waterlogged()` computes its value during placement.

## Example

```javascript
// Choose the block registry and provide a callback.
StartupEvents.registry('block', event => {
	// Register the grate with the waterlogged property and a placement callback.
	event.create('grate').waterlogged().placementState(ctx => {
		ctx.waterlogged()
	})
})
```

### Example with optional settings

Replace `event.create('grate')` with the following expression. Keep the rest of the chain in place.

`event.create('grate').hardness(2).resistance(6).soundType('wood').lightLevel(0.6)`

- `.hardness(2)` Sets the mining hardness to 2.
- `.resistance(6)` Sets blast resistance to 6.
- `.soundType('wood')` Uses wood sounds.
- `.lightLevel(0.6)` Sets the light level to 0.6 on the builder’s fractional scale.

## What it does

The placement callback enabled waterlogging when the destination contained water. The same block placed in air had `waterlogged` set to false.
