---
title: Set remaining tool durability
topic_id: addon.lootjs.lootjs-durability
kind: guide
addon_id: lootjs
folders:
  - server_scripts
examples:
  - addon.lootjs.lootjs-durability.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

This example replaces the contents of the vanilla bonus chest. Use it on its own.

This example replaces all original bonus chest loot. Run it separately from other examples that clear the same table.

## Syntax

`LootEntry.of(value).damage(fraction)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `'minecraft:diamond_pickaxe'` | Item supplied by this loot entry. |
| `fraction` | `0.25` | Fraction of durability used to calculate damage. |

`.damage(fraction)` uses the fraction of durability to keep. A value of 0.25 leaves about one quarter.

## Example

```javascript
// Edit the bonus chest with LootJS
LootJS.lootTables(event => {
	// Find the vanilla bonus chest
	const table = event.getLootTable('minecraft:chests/spawn_bonus_chest')
	table.clear()
	// Set remaining tool durability
	table.createPool(pool => {
		pool.rolls(1)
		pool.addEntry(LootEntry.of('minecraft:diamond_pickaxe').damage(0.25))
	})
})
```

## What it does

The pickaxe keeps about a quarter of its durability. It has 1,170 damage out of 1,561, leaving 391 durability points.

## Issues

> In this version, LootJS reads the lower bound in a `{ min, max }` object as an integer. With `damage({ min: 0.5, max: 0.5 })`, the range started at zero, so a diamond hoe could have less than half its durability left. Use `damage(0.5)`, `damage({ value: 0.5 })` or `damage([0.5, 0.5])` for a fixed half. The last two forms each gave 780 damage out of 1,561 in the same test.
