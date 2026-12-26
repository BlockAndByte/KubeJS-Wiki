---
title: "Remove a matching entry from a loot group"
topic_id: addon.lootjs.remove-a-matching-entry-from-a-loot-group
kind: guide
addon_id: lootjs
section: Addons
folders:
  - server_scripts
examples:
  - addon.lootjs.remove-a-matching-entry-from-a-loot-group.example1
---

Requires [LootJS 1.21.1-3.7.0+neoforge](overview.md).

Save this in `kubejs/server_scripts/lootjs_remove-a-matching-entry-from-a-loot-group.js`. Restart Minecraft.

## Syntax

`group.removeItem(filter)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `filter` | `diamonds` | Limits which entries the call affects. |

`group.getEntries().size()`

`removeItem(filter)` deletes matching entries. `getEntries()` returns the underlying list.

## Example

```javascript
// Remove only the diamond from a temporary loot group.
ServerEvents.loaded(event => {
	// Start with a flint entry and a diamond entry.
	const group = LootEntry.group(LootEntry.of('minecraft:flint'), LootEntry.of('minecraft:diamond'))
	// Match diamonds regardless of components.
	const diamonds = ItemFilter.item('minecraft:diamond', false)
	group.removeItem(diamonds)
	console.info('Remaining entries: ' + group.getEntries().size())
})
```

## What it does

Only the flint entry remained. The example creates a temporary group without modifying any live loot table.
