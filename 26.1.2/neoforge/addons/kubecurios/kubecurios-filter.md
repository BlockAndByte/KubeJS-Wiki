---
title: Distinguish damage tags from damage types
topic_id: addon.kubecurios.kubecurios-filter
kind: guide
addon_id: kubecurios
folders:
  - server_scripts
examples:
  - addon.kubecurios.kubecurios-filter.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Read the KubeCurios damage filter through its Java helper.

## Syntax

`PlayerEvents.loggedIn(callback)`

Receives the login event for the player who joined.

`damageFilter.parse('#minecraft:is_fire')`

## Example

```javascript
// Check two filter forms when a player joins.
PlayerEvents.loggedIn(event => {
	// Load the damage filter parser.
	const damageFilter = Java.loadClass('com.aurelith.kubecurios.combat.CurioCombatEffects$DamageFilter')
	console.info('Damage tags ' + damageFilter.parse('#minecraft:is_fire').tag() + '/' + damageFilter.parse('minecraft:lava').tag())
})
```

## What it does

A leading hash selects a damage type tag. A plain lava ID is a single damage type. This example only parses the filters.
