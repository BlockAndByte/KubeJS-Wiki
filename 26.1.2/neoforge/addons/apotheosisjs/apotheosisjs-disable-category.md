---
title: Exclude a diamond hoe from loot categories
topic_id: addon.apotheosisjs.apotheosisjs-disable-category
kind: guide
addon_id: apotheosisjs
folders:
  - server_scripts
examples:
  - addon.apotheosisjs.apotheosisjs-disable-category.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Override the Apotheosis loot category for a single item in server scripts.

## Syntax

`event.disableItem(itemId)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `itemId` | `'minecraft:diamond_hoe'` | Item to disable. |

Call `event.disableItem(itemId)` inside `ApothEvents.lootCategoryOverride` to disable the loot category for that item.

## Example

```javascript
// Change the category for diamond hoes only.
ApothEvents.lootCategoryOverride(event => {
	// Assign the built-in empty category.
	event.disableItem('minecraft:diamond_hoe')
})
```

## What it does

The diamond hoe reports the category `apotheosis:none`. The override changes its category without removing the item or its crafting recipe.
