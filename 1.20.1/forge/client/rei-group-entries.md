---
title: "Group related items in REI"
topic_id: core.client.rei-group-entries
kind: guide
folders:
  - client_scripts
examples:
  - core.client.rei-group-entries.example1
---

Requires Roughly Enough Items 12.1.785 and Cloth Config 11.1.165. Disable JEI and REI Plugin Compatibilities for this setup.

Save this in `kubejs/client_scripts/rei-group-entries.js`. Restart Minecraft.

## Syntax

`event.groupItems(id, label, ingredient)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:garden_tools'` | Identifies the entry. |
| `label` | `Text.of('Garden tools')` | Label shown for the group in the recipe viewer. |
| `ingredient` | `Ingredient.of(['minecraft:diamond_hoe', 'minecraft:iron_hoe'])` | Ingredient to match. |

`event.groupItems(id, label, ingredient)` groups entries under a collapsible label. The ingredient selects the two hoes.

## Example

```javascript
// Create a collapsible group for two hoes.
REIEvents.groupEntries(event => {
	// Supply a group ID, a display name and the member items.
	event.groupItems('kubejs:garden_tools', Text.of('Garden tools'), Ingredient.of(['minecraft:diamond_hoe', 'minecraft:iron_hoe']))
})
```

For bold gold text with italics turned off, replace `Text.of('Garden tools')` with `Text.of('Garden tools').gold().bold().italic(false)`. Keep any following calls on the same component.

## What it does

The collapsible entry registry contained `kubejs:garden_tools` under the name “Garden tools”. The ingredient selects the iron and diamond hoes. The registration check covered the group ID and label.
