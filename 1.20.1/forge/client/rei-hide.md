---
title: "Hide an item in REI"
topic_id: core.client.rei-hide
kind: guide
folders:
  - client_scripts
examples:
  - core.client.rei-hide.example1
---

Requires Roughly Enough Items 12.1.785 and Cloth Config 11.1.165. Disable JEI and REI Plugin Compatibilities for this setup.

Save this in `kubejs/client_scripts/rei-hide.js`. Restart Minecraft.

## Syntax

`event.hide(id)` filters an entry from the visible REI list without deleting its registry entry.

## Example

```javascript
// Filter the item entry type and hide coal.
REIEvents.hide('minecraft:item', event => {
	// Hide coal in REI.
	event.hide('minecraft:coal')
})
```

## What it does

Coal remained in REI’s complete entry registry but disappeared from its filtered list. Diamonds appeared in both lists.
