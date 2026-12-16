---
layout: wiki
title: "Read the jump statistic"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the Stats Java class.
	const stats = Java.loadClass('net.minecraft.stats.Stats')
	console.info('util-stat ' + Utils.getStat(stats.JUMP).getValue())
})
```

## What it does

Reads the jump statistic with Minecraft’s registered `Stats.JUMP` identifier.

## Issues

> Passing the string `minecraft:jump` directly to `Utils.getStat` caused a null identifier error during this test.
