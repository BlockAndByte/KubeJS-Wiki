---
layout: wiki
title: "Disable combining items for repair"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('item', event => {
	// Register kubejs:item_repair with the settings below.
	event.create('kubejs:item_repair').maxDamage(80).disableRepair()
})
```

## What it does

The registered stack returns `false` from `isCombineRepairable()`. This checks combination repair only.
