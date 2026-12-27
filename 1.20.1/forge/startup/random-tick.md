---
title: "Change a block on a random tick"
topic_id: core.startup.random-tick
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.random-tick.example1
---

Save this in `kubejs/startup_scripts/random-tick.js`. Restart the server.

Use one registration per block ID. Other examples reuse the same ID with different settings.

## Syntax

`event.create(id).randomTick(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'spring'` | Registry name for the new entry. |
| `callback` | `ctx => { … }` | Runs when the game randomly ticks this block. |

`.randomTick(callback)` responds to random ticks. It does not specify a fixed interval.

## Example

```javascript
// Select the block registry and supply its callback.
StartupEvents.registry('block', event => {
	// Register the block that becomes gold.
	event.create('spring')
		.randomTick(ctx => ctx.block.set('minecraft:gold_block'))
})
```

### Example with optional settings

Replace `event.create('spring')` with the following expression. Keep the rest of the chain in place.

`event.create('spring').hardness(2).resistance(6).soundType('wood').lightLevel(0.6)`

- `.hardness(2)` Sets the mining hardness to 2.
- `.resistance(6)` Sets blast resistance to 6.
- `.soundType('wood')` Uses wood sounds.
- `.lightLevel(0.6)` Sets the light level to 0.6 on the builder’s fractional scale.

## What it does

The block changed into a gold block when its random tick ran. This does not set a fixed delay. The callback’s level and server matched the original block’s level and server. It retained the supplied block and random source.
