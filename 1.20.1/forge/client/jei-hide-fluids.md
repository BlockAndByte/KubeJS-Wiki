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

## Syntax

`event.hide(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'minecraft:water'` | Identifies the entry. |

`event.hide(id)` hides an entry in JEI’s list. The event determines whether the ID identifies an item or a fluid.

## Example

```javascript
// Select water and lava for removal from the viewer.
JEIEvents.hideFluids(event => {
	// Hide water.
	event.hide('minecraft:water')
	// Hide lava.
	event.hide('minecraft:lava')
})
```

## What it does

The listener hides water and lava. The control run counted one lava entry before hiding and zero afterward. With [the add example](jei-add-fluids.md) also installed, lava returned while water stayed hidden.
