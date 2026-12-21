---
title: Read the jump statistic
topic_id: core.server.util-stat
kind: guide
folders:
  - server_scripts
examples:
  - core.server.util-stat.example
section: Server scripts
related:
  - core.server.player-stats
  - core.server.stat-timers
  - core.server.player-counter-read
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`Utils.getStat(stats.JUMP).value` reads the registered value. For a player’s jump count, use the [player statistic](stat-jump.md).

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the Stats Java class.
	const stats = Java.loadClass('net.minecraft.stats.Stats')
	console.info('util-stat ' + Utils.getStat(stats.JUMP).value)
})
```

## What it does

This lookup identifies the jump statistic without reading any player’s count.

## Issues

> Passing the string `minecraft:jump` directly to `Utils.getStat` caused a null identifier error during this test.
