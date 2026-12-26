---
title: "Append a reward to a loot entry group"
topic_id: addon.lootjs.append-a-reward-to-a-loot-entry-group
kind: guide
addon_id: lootjs
section: Addons
folders:
  - server_scripts
examples:
  - addon.lootjs.append-a-reward-to-a-loot-entry-group.example1
---

Requires [LootJS 1.21.1-3.7.0+neoforge](overview.md).

Save this in `kubejs/server_scripts/lootjs_append-a-reward-to-a-loot-entry-group.js`. Restart Minecraft.

## Syntax

`rewards.addEntry(entry)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `entry` | `LootEntry.of('minecraft:stick')` | Entry to include in the pool. |

`event.addTableModifier(table).addLoot(group)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `table` | `'minecraft:chests/simple_dungeon'` | Loot table that receives the modifier. |
| `group` | `rewards` | Group whose entries are inspected. |

`addEntry(entry)` appends an entry to an existing group. `addLoot(group)` adds that group to the table modifier.

## Example

```javascript
// Add a group of rewards to the simple dungeon chest.
LootJS.modifiers(event => {
	// Start the group with one diamond hoe.
	const rewards = LootEntry.group(LootEntry.of('minecraft:diamond_hoe'))
	rewards.addEntry(LootEntry.of('minecraft:stick'))
	// Attach the group to the dungeon chest table.
	event.addTableModifier('minecraft:chests/simple_dungeon').addLoot(rewards)
})
```

## What it does

A dungeon chest roll included a diamond hoe from the group.

## Issues

> On this build, `isGroup()` returned false on a group and true on an alternatives entry. The group also reported `isComposite()` as false and `isSimple()` as true. Check `String(entry.type) == "minecraft:group"` for the group ID.
