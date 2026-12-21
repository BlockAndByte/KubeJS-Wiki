---
title: Target blocks and entities
topic_id: addon.lootjs.target-blocks-and-entities
kind: guide
addon_id: lootjs
folders:
  - server_scripts
examples:
  - addon.lootjs.target-blocks-and-entities.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

## Syntax

`addBlockModifier(id)` and `addEntityModifier(id)` select a block and an entity by ID. `addTableModifier(LootType.BLOCK)` starts with all block tables before `matchBlock` selects stone.

## Example

```javascript
LootJS.modifiers(event => {
	// Configure a modifier for matching block loot.
	event.addBlockModifier('minecraft:stone').addLoot('minecraft:torch')
	// Configure a modifier for matching loot tables.
	event.addTableModifier(LootType.BLOCK).matchBlock('minecraft:stone').addLoot('minecraft:stick')
	// Configure a modifier for matching entity loot.
	event.addEntityModifier('minecraft:pig').addLoot('minecraft:feather')
})
```

## What it does

Stone loot gains a torch and a stick. Pig loot gains a feather. Dirt and cow loot serve as controls and receive none of the additions for the other targets.
