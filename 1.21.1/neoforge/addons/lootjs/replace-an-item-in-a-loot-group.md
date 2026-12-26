---
title: "Replace an item in a loot group"
topic_id: addon.lootjs.replace-an-item-in-a-loot-group
kind: guide
addon_id: lootjs
section: Addons
folders:
  - server_scripts
examples:
  - addon.lootjs.replace-an-item-in-a-loot-group.example1
---

Requires [LootJS 1.21.1-3.7.0+neoforge](overview.md).

Save this in `kubejs/server_scripts/lootjs_replace-an-item-in-a-loot-group.js`. Restart Minecraft.

## Syntax

`group.replaceItem(filter, item)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `filter` | `filter` | Limits which entries the call affects. |
| `item` | `Item.of('minecraft:stick').item` | Item or stack to use. |

`group.hasItem(filter)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `filter` | `filter` | Limits which entries the call affects. |

`replaceItem(filter, item)` changes matching entries. `hasItem(filter)` checks the group afterward.

## Example

```javascript
// Replace one entry in a temporary loot group.
ServerEvents.loaded(event => {
	// Start with a single diamond.
	const group = LootEntry.group(LootEntry.of('minecraft:diamond'))
	// Match a diamond without requiring the same components.
	const filter = ItemFilter.item('minecraft:diamond', false)
	// Supply the filter and the replacement item.
	group.replaceItem(filter, Item.of('minecraft:stick').item)
	console.info('Still contains a diamond: ' + group.hasItem(filter))
})
```

## What it does

The temporary group contained a stick in place of the diamond. The script does not edit a registered table.
