---
title: "Hide fluids in JEI"
topic_id: core.client.jei-hide-fluids
kind: guide
folders:
  - client_scripts
examples:
  - core.client.jei-hide-fluids.example1
---

Requires Just Enough Items 15.75.0.244 and MezzConfig 0.7.5. Disable REI for this setup.

Save this in `kubejs/client_scripts/jei-hide-fluids.js`. Restart Minecraft.

```javascript
// Select water and lava for removal from the viewer.
JEIEvents.hideFluids(event => {
	event.hide('minecraft:water')
	event.hide('minecraft:lava')
})
```

## What it does

The listener hides water and lava. The control run counted one lava entry before hiding and zero afterward. With [the add example](jei-add-fluids.md) also installed, lava returned while water stayed hidden.
