---
title: Modify a rolled stack
topic_id: addon.lootjs.modify-a-rolled-stack
kind: guide
addon_id: lootjs
folders:
  - server_scripts
examples:
  - addon.lootjs.modify-a-rolled-stack.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

## Syntax

`event.addTableModifier(table).modifyLoot(filter, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `table` | `'minecraft:chests/simple_dungeon'` | Loot table that receives the modifier. |
| `filter` | `'minecraft:charcoal'` | Limits which entries the call affects. |
| `callback` | `stack => { … }` | Changes the generated loot before it is returned. |

`.modifyLoot(filter, callback)` passes each matching stack to the callback. It can only change charcoal already present in the roll. See [Replace rolled loot](remove-or-replace-rolled-loot.md) for the coal replacement.

## Example

```javascript
LootJS.modifiers(event => {
	// Configure a modifier for matching loot tables.
	event
		.addTableModifier('minecraft:chests/simple_dungeon')
		// Filter, callback.
		.modifyLoot('minecraft:charcoal', stack => Item.of('3x minecraft:charcoal'))
})
```

## What it does

Replaces each matching charcoal stack with three charcoal. The vanilla dungeon table can supply coal. To make this example work on those rolls, insert `.replaceLoot('minecraft:coal', 'minecraft:charcoal')` immediately before `.modifyLoot(...)` in the same chain.

In twelve rolls, four contained charcoal and each stack had three items. Running the replacement in a separate modifier after this callback yielded one charcoal on each of the four matching rolls.
