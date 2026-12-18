---
title: Read the default impact cost
topic_id: addon.kubejs-oritech.oritech-impact-cobblestone
kind: guide
addon_id: kubejs-oritech
folders:
  - server_scripts
examples:
  - addon.kubejs-oritech.oritech-impact-cobblestone.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Read the ordinary impact cost for cobblestone.

```javascript
// Read the ordinary impact cost for cobblestone.
// ID, impact handler.
OritechEvents.particleImpact('minecraft:cobblestone', event => {
	console.info('Impact on cobblestone')
	// Run the default collision and log the cost.
	console.info('Default impact ' + event.runDefaultImpact())
})
```

## What it does

At speed one, the default calculation returned two for cobblestone. Running the default impact may affect the hit block. A powered accelerator fired an apple through a ring, a motor and a sensor. The impact on cobblestone triggered this handler. The accelerator still recorded the apple as its active item after impact.
