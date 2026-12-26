---
title: Filter entity loot by who caused the drop
topic_id: addon.lootjs.filter-entity-loot-by-who-caused-the-drop
kind: guide
addon_id: lootjs
folders:
  - server_scripts
examples:
  - addon.lootjs.filter-entity-loot-by-who-caused-the-drop.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

## Syntax

`event.addEntityModifier(id).killedByPlayer().addLoot(loot)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'minecraft:pig'` | Entity type selected by the modifier. |
| `loot` | `'minecraft:emerald'` | Loot entry to add. |

Use `.killedByPlayer()` on the pig modifier before adding the emerald. The condition checks credit for the kill.

## Example

```javascript
LootJS.modifiers(event => {
	// Configure a modifier for matching entity loot.
	event.addEntityModifier('minecraft:pig').killedByPlayer().addLoot('minecraft:emerald')
})
```

## What it does

A pig loot roll credited to a player gains an emerald. An environmental death without player credit does not gain it.
