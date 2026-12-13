---
layout: wiki
title: "Log a random block tick"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
BlockEvents.randomTick('kubejs:audit_random_tick', event => {
  console.info('randomTick ' + event.getBlock().id + ' received a random tick')
})
```

## What it does

Prints the block ID each time the registered block receives a random tick. Random ticks have no fixed interval.

## Startup script

Save this once in [`kubejs/startup_scripts/`](../startup/index.md) and restart Minecraft. Place the new block to receive random ticks.

```javascript
StartupEvents.registry('block', event => {
  event.create('audit_random_tick').randomTick(() => {})
})
```
