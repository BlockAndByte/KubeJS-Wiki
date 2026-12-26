---
title: Group alternatives and sequence entries
topic_id: addon.lootjs.group-alternatives-and-sequence-entries
kind: guide
addon_id: lootjs
folders:
  - server_scripts
examples:
  - addon.lootjs.group-alternatives-and-sequence-entries.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

## Syntax

`group.addAlternativesLoot(first, second)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `first` | `LootEntry.of('minecraft:apple')` | First entry to try. |
| `second` | `LootEntry.of('minecraft:carrot')` | Entry tried if the first alternative fails. |

`group.addSequenceLoot(first, second)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `first` | `LootEntry.of('minecraft:stick')` | First entry in the sequence. |
| `second` | `LootEntry.of('minecraft:feather')` | Entry attempted if the preceding step succeeds. |

Use `addAlternativesLoot` to try entries in order until one succeeds. `addSequenceLoot` adds the stick and feather in sequence in this example.

## Example

```javascript
LootJS.modifiers(event => {
	// Configure a modifier for matching loot tables.
	event
		.addTableModifier('minecraft:chests/spawn_bonus_chest')
		.matchDimension('minecraft:overworld')
		.randomChance(1)
		.group(group => {
			// Entry, second entry.
			group.addAlternativesLoot(
				LootEntry.of('minecraft:apple'),
				LootEntry.of('minecraft:carrot')
			)
			// Entry, second entry.
			group.addSequenceLoot(
				LootEntry.of('minecraft:stick'),
				LootEntry.of('minecraft:feather')
			)
		})
})
```

## What it does

In the test, the apple is the first successful alternative and both sequence entries are added. A separate modifier with `randomChance(0)` contributes no loot. A modifier targeting the Nether also contributes nothing to the Overworld roll, even at full chance.
