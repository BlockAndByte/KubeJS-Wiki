---
title: "Identify a loot entry"
topic_id: addon.lootjs.identify-a-loot-entry
kind: guide
addon_id: lootjs
section: Addons
folders:
  - server_scripts
examples:
  - addon.lootjs.identify-a-loot-entry.example1
---

Requires [LootJS 1.21.1-3.7.0+neoforge](overview.md).

Save this in `kubejs/server_scripts/lootjs_identify-a-loot-entry.js`. Restart Minecraft.

## Syntax

`LootEntry.group(first, second)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `first` | `LootEntry.of('minecraft:diamond')` | Loot entry included in the group. |
| `second` | `LootEntry.of('minecraft:stick')` | Loot entry included in the group. |

`group.isGroup()`

`group.isItem()`

`LootEntry.group(first, second)` groups two entries. Use `isGroup()` and `isItem()` to distinguish a group from a single item.

## Example

```javascript
// Inspect a group without editing a loot table.
ServerEvents.loaded(event => {
	// Group a diamond and a stick as two separate entries.
	const group = LootEntry.group(LootEntry.of('minecraft:diamond'), LootEntry.of('minecraft:stick'))
	console.info('Group: ' + group.isGroup())
	console.info('Single item: ' + group.isItem())
})
```

## What it does

The group returned false for both checks.

## Issues

In this build `isGroup()` checks the alternatives type. It returned true for an alternative and false for a group. The group also reported `isComposite()` as false and `isSimple()` as true. Avoid using those checks to identify groups.
