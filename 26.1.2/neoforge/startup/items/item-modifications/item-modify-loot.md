---
title: Set a default container loot table
topic_id: core.startup.item-modify-loot
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-modify-loot.example
section: Startup scripts
related:
  - core.startup.item-modify-base
  - core.startup.item-modify-lock
  - core.startup.item-modify-dyed
  - core.startup.item-modify-seed
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.modify(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:cyan_shulker_box'` | Selects the entries to modify. |
| `callback` | `item => { … }` | Receives the selected entry so its properties can be changed. |

Set `item.containerLootTable` to `'minecraft:chests/simple_dungeon'` inside the modification callback to change the default for new stacks.

## Example

```javascript
// Change item defaults during startup.
ItemEvents.modification(event => {
	// Select minecraft:cyan_shulker_box and apply the changes in the callback.
	event.modify('minecraft:cyan_shulker_box', item => {
		item.containerLootTable = 'minecraft:chests/simple_dungeon'
	})
})
```

To combine settings for `minecraft:cyan_shulker_box`, add these lines at the start of the `item => { … }` callback.

- `item.glintOverride = true`
- `item.rarity = 'epic'`

## What it does

The cyan shulker box item carries a reference to the simple dungeon loot table. Reading the table ID leaves the loot ungenerated.
