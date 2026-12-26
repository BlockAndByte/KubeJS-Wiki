---
title: "Hide a recipe category in REI"
topic_id: core.client.rei-remove-categories
kind: guide
folders:
  - client_scripts
examples:
  - core.client.rei-remove-categories.example1
---

Requires Roughly Enough Items 12.1.785 and Cloth Config 11.1.165. Disable JEI and REI Plugin Compatibilities for this setup.

Save this in `kubejs/client_scripts/rei-remove-categories.js`. Restart Minecraft.

## Syntax

`event.remove(category)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `category` | `'minecraft:plugins/smelting'` | Category from which to remove the entries. |

`event.remove(category)` hides a display category. Use REI’s `minecraft:plugins/smelting` ID for smelting.

## Example

```javascript
// Hide the REI smelting category.
REIEvents.removeCategories(event => {
	// Hide the smelting category.
	event.remove('minecraft:plugins/smelting')
})
```

## What it does

REI reported smelting as hidden and crafting as visible. The callback fired twice during the tested load, so avoid using its call count as a world-load counter.
