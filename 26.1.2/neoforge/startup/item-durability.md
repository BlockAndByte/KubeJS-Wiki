---
title: Give an item durability
topic_id: core.startup.item-durability
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-durability.example
section: Startup scripts
related:
  - core.startup.item-repair
  - core.startup.item-glow
  - core.startup.item-only
  - core.startup.item-quick
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('item', event => {
	// Register kubejs:item_durability with the settings below.
	event.create('kubejs:item_durability').maxDamage(60)
})
```

## What it does

Sets maximum damage to 60.
