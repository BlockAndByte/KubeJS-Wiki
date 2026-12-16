---
layout: wiki
title: "Register a light-emitting block"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](../startup/index.md)

Use the block registry and set light emission with `.lightLevel()`. The builder accepts a fraction from 0 to 1. Call `.noItem()` to omit the corresponding inventory item.

```javascript
// Register the content below during startup.
StartupEvents.registry('block', event => {
	// Register kubejs:audit_light with the settings below.
	event.create('kubejs:audit_light').lightLevel(0.6).noItem()
})
```

## What it does

Registers a block that emits light at level 9 and has no inventory item. In a test world, place it with `/setblock ~ ~ ~1 kubejs:audit_light`.
