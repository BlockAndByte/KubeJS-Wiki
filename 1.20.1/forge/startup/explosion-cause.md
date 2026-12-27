---
title: "Read the cause of a block explosion"
topic_id: core.startup.explosion-cause
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.explosion-cause.example1
---

Save the following script before starting Minecraft. Restart after changing startup scripts.

`kubejs/startup_scripts/explosion-cause.js`

## Syntax

`event.create(id).resistance(resistance).exploded(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'fragile'` | Registry name for the new entry. |
| `resistance` | `0` | Resistance to explosion damage. |
| `callback` | `ctx => { … }` | Handles the explosion affecting this block. |

`.exploded(callback)` supplies the explosion context. Check for missing entities before reading the cause or igniter.

## Example

```javascript
// The ID selects the registry. The function adds entries to it.
StartupEvents.registry('block', event => {
	event
		.create('fragile')
		.resistance(0)
		.exploded(ctx => {
			console.info(
				'cause ' +
					[
						ctx.explosion != null,
						ctx.damageSource != null,
						ctx.radius,
						ctx.cause.type
					].join('/')
			)
		})
})
```

### Example with optional settings

Replace `event.create('fragile')` with the following expression. Keep the rest of the chain in place.

`event.create('fragile').hardness(2).soundType('wood').lightLevel(0.6)`

- `.hardness(2)` Sets the mining hardness to 2.
- `.soundType('wood')` Uses wood sounds.
- `.lightLevel(0.6)` Sets the light level to 0.6 on the builder’s fractional scale.

## What it does

The exploded callback received an explosion object, a damage source and a radius of two. Its `ctx.cause.type` identified the pig supplied by the explosion builder. A constructed explosion context reported the pig as both cause and igniter and a radius of three. The saved `blockState` retained stone after the live `block` changed to granite. The context did not detonate the explosion.
