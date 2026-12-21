---
title: "Bounce entities after a fall"
topic_id: core.startup.block-bounce
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-bounce.example1
---

Save the following script before starting Minecraft. Restart after changing startup scripts.

`kubejs/startup_scripts/block-bounce.js`

Use one registration per block ID. Other examples reuse the same ID with different settings.

## Syntax

`.bounciness(factor)` configures the rebound after a fall.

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

The callback installed by `bounciness(0.75)` changed a pig's vertical velocity from minus two to plus 1.5.
