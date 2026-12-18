---
title: Choose a fence gate wood type
topic_id: core.startup.block-gate
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-gate.example
section: Startup scripts
related:
  - core.startup.block-traits-wood
  - core.startup.block-traits-translucent
  - core.startup.block-dynamic-map
  - core.startup.block-instrument
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_gate with the settings below.
	event
		// ID, builder type.
		.create('kubejs:block_gate', 'fence_gate')
		.behaviour(Java.loadClass('net.minecraft.world.level.block.state.properties.WoodType').OAK)
})
```

## What it does

Pass the oak wood type object. The registered fence gate uses `minecraft:block.wood.break`.

## Issues

> Passing the string `oak` directly to `behaviour` failed conversion to `WoodType` during registration.
