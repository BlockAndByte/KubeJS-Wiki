---
title: Set particle consumption flags
topic_id: addon.kubejs-oritech.oritech-impact-obsidian
kind: guide
addon_id: kubejs-oritech
folders:
  - server_scripts
examples:
  - addon.kubejs-oritech.oritech-impact-obsidian.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Use one momentum and consume only the item at obsidian.

```javascript
// Use one momentum and consume only the item at obsidian.
// ID, impact handler.
OritechEvents.particleImpact('minecraft:obsidian', event => {
	console.info('Impact on obsidian')
	// Return this impact result to the accelerator.
	// Used, consume item, consume particle.
	event.handle(1, true, false)
})
```

## What it does

The second argument controlled item consumption. The third kept the particle. A powered accelerator fired an apple through a ring, a motor and a sensor. The impact on obsidian triggered this handler. The active item was empty after impact.
