---
layout: wiki
title: "Choose a fence gate wood type"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('block', event => {
	// Register kubejs:block_gate with the settings below.
	event
		.create('kubejs:block_gate', 'fence_gate')
		.behaviour(Java.loadClass('net.minecraft.world.level.block.state.properties.WoodType').OAK)
})
```

## What it does

Pass the oak wood type object. The registered fence gate uses `minecraft:block.wood.break`.

## Issues

> Passing the string `oak` directly to `behaviour` failed conversion to `WoodType` during registration.
