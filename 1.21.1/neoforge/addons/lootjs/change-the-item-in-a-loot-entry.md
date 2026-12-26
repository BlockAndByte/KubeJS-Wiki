---
title: "Change the item in a loot entry"
topic_id: addon.lootjs.change-the-item-in-a-loot-entry
kind: guide
addon_id: lootjs
section: Addons
folders:
  - server_scripts
examples:
  - addon.lootjs.change-the-item-in-a-loot-entry.example1
---

Requires [LootJS 1.21.1-3.7.0+neoforge](overview.md).

Save this in `kubejs/server_scripts/lootjs_change-the-item-in-a-loot-entry.js`. Restart Minecraft.

## Syntax

`entry.setItem(item)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `item` | `Items.STICK` | Item or stack to use. |

`setItem(item)` changes the item held by an existing loot entry.

## Example

```javascript
// Change a loot entry before adding it to a pool.
ServerEvents.loaded(event => {
	// Start with a diamond.
	const entry = LootEntry.of('minecraft:diamond')
	entry.setItem(Items.STICK)
	console.info('Changed to stick: ' + (entry.item == Items.STICK))
})
```

## What it does

The entry stopped representing a diamond and matched the stick filter. This example edits a standalone entry without changing a loot table.
