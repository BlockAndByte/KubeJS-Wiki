---
layout: wiki
title: "Log a random block tick"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Handle BlockEvents.randomTick with the callback below.
BlockEvents.randomTick('kubejs:audit_random_tick', event => {
	console.info('randomTick ' + event.getBlock().id + ' received a random tick')
})
```

## What it does

Prints the block ID each time the registered block receives a random tick. Random ticks have no fixed interval.

## Startup script

Save this once in [`kubejs/startup_scripts/`](../startup/index.md) and restart Minecraft. Place the new block to receive random ticks.

```javascript
// Register the content below during startup.
StartupEvents.registry('block', event => {
	// Register audit_random_tick with the settings below.
	event.create('audit_random_tick').randomTick(() => {})
})
```
