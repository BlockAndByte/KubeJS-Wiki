---
title: "Use cutout block defaults"
topic_id: core.startup.cutout
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.cutout.example1
---

Save the following script before starting Minecraft. Restart after changing startup scripts.

`kubejs/startup_scripts/cutout.js`

Use one registration per block ID. Other examples reuse the same ID with different settings.

## Syntax

`StartupEvents.registry(registry, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `registry` | `'block'` | Selects the registry to work with. |
| `callback` | `event => { … }` | Registers entries in the selected registry at startup. |

`event.create(id).mapColor(mapColor).instrument(instrument).bounciness(factor).noValidSpawns(enabled).redstoneConductor(enabled).viewBlocking(enabled).suffocating(enabled)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'amber'` | Registry name for the new entry. |
| `mapColor` | `'gold'` | Colour representing the block on a map. |
| `instrument` | `'bell'` | Instrument used by a note block above this block. |
| `factor` | `0.75` | Multiplier applied to the original value. |
| `noValidSpawns.enabled` | `true` | When enabled, prevents this surface from being a valid spawn location. |
| `redstoneConductor.enabled` | `false` | Controls whether the block conducts redstone signals. |
| `viewBlocking.enabled` | `false` | Controls whether the block obstructs a view through it. |
| `suffocating.enabled` | `false` | Controls whether entities inside the block can suffocate. |

`event.create(id).dynamicMapColor(callback).defaultCutout()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'blue'` | Registry name for the new entry. |
| `callback` | `state => { … }` | Chooses the block’s map colour at the current position. |

## Example

```javascript
// The ID selects the registry. The function adds entries to it.
StartupEvents.registry('block', event => {
	event
		.create('amber')
		.mapColor('gold')
		.instrument('bell')
		.bounciness(0.75)
		.noValidSpawns(true)
		.redstoneConductor(false)
		.viewBlocking(false)
		.suffocating(false)
	event
		.create('blue')
		.dynamicMapColor(state => 'diamond')
		.defaultCutout()
})
```

### Example with optional settings

Replace `event.create('amber')` with the following expression. Keep the rest of the chain in place.

`event.create('amber').hardness(2).resistance(6).soundType('wood').lightLevel(0.6)`

- `.hardness(2)` Sets the mining hardness to 2.
- `.resistance(6)` Sets blast resistance to 6.
- `.soundType('wood')` Uses wood sounds.
- `.lightLevel(0.6)` Sets the light level to 0.6 on the builder’s fractional scale.

## What it does

The block using `defaultCutout()` did not conduct redstone, block sight or cause suffocation. Its top surface did not accept pig spawning. The same checks passed with those settings configured individually.
