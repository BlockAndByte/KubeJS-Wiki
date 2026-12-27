---
title: Set a default loot table seed
topic_id: core.startup.item-modify-seed
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-modify-seed.example
section: Startup scripts
related:
  - core.startup.item-modify-loot
  - core.startup.item-modify-dyed
  - core.startup.item-modify-map-color
  - core.startup.item-modify-repair-cost
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`item.setContainerLootTable(table, seed)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `table` | `'minecraft:chests/simple_dungeon'` | Loot table the container uses when generating its contents. |
| `seed` | `42` | Initial seed for the random sequence. |

`ItemEvents.modification(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ItemEvents.modification` fires. |

`item.setContainerLootTable(table, seed)` stores the loot table ID and a numeric seed. The example checks the seed without generating loot.

`item.setContainerLootTable('minecraft:chests/simple_dungeon', 42)` Table, seed.

## Example

```javascript
// Change item defaults during startup.
ItemEvents.modification(event => {
	// Select minecraft:pink_shulker_box and apply the changes in the callback.
	event.modify('minecraft:pink_shulker_box', item => {
		// Use the simple dungeon loot table with seed 42.
		item.setContainerLootTable('minecraft:chests/simple_dungeon', 42)
	})
})
```

To combine settings for `minecraft:pink_shulker_box`, add these lines at the start of the `item => { … }` callback.

- `item.glintOverride = true`
- `item.rarity = 'epic'`

## What it does

The pink shulker box item stores loot table seed 42.
