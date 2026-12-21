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

Replaces each matching charcoal stack with three charcoal. Apply the callback after replacing coal with charcoal to get the final count of three.
