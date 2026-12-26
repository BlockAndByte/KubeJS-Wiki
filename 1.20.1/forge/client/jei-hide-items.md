---
title: "Hide an item in JEI"
topic_id: core.client.jei-hide-items
kind: guide
folders:
  - client_scripts
examples:
  - core.client.jei-hide-items.example1
---

Requires Just Enough Items 15.75.0.244 and MezzConfig 0.7.5. Disable REI for this setup.

Save this in `kubejs/client_scripts/jei-hide-items.js`. Restart Minecraft.

## Syntax

`event.hide(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'minecraft:coal'` | Identifies the entry. |

`event.hide(id)` hides an entry in JEI’s list. The event determines whether the ID identifies an item or a fluid.

## Example

```javascript
// Hide coal from the JEI item list.
JEIEvents.hideItems(event => {
	// Filter coal out of the item list.
	event.hide('minecraft:coal')
})
```

## What it does

Coal disappeared from JEI’s ingredient list. The diamond entry remained. This changes the recipe viewer’s list and leaves Minecraft’s item registry alone.
