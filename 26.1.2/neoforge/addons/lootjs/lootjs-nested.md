---
title: Replace items inside nested loot groups
topic_id: addon.lootjs.lootjs-nested
kind: guide
addon_id: lootjs
folders:
  - server_scripts
examples:
  - addon.lootjs.lootjs-nested.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Choose whether a loot edit reaches entries inside nested groups.

## Syntax

`group.replaceItem(filter, replacement, recursive)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `filter` | `'minecraft:emerald'` | Limits which entries the call affects. |
| `replacement` | `'minecraft:diamond_hoe'` | Item substituted for a matching entry. |
| `recursive` | `false` | Also visit nested entries when enabled. |

`group.replaceItem(filter, replacement, recursive)` changes only direct entries when the last argument is false.

## Example

```javascript
// Add two loot entries to the bonus chest.
LootJS.modifiers(event => {
	// Place one emerald directly in the group and another inside a subgroup.
	// Entry, second entry.
	const group = LootEntry.group('minecraft:emerald', LootEntry.group('minecraft:emerald'))
	// Replace only the outer emerald with a diamond hoe.
	// Filter, item, deep replace.
	group.replaceItem('minecraft:emerald', 'minecraft:diamond_hoe', false)
	// Add the edited group to the chest.
	event.addTableModifier('minecraft:chests/spawn_bonus_chest').addLoot(group)
})
```

## What it does

The roll added one diamond hoe and one emerald. Omitting the final argument or passing true also replaces nested entries. The same depth setting worked with removeItem, removeTag, removeReference, removeEntry and modifyEntry.
