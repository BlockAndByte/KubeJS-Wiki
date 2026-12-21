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

## What it does

The block using `defaultCutout()` did not conduct redstone, block sight or cause suffocation. Its top surface did not accept pig spawning. The same checks passed with those settings configured individually.
