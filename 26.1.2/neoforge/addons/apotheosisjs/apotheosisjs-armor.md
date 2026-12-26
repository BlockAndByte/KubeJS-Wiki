---
title: Read base armor
topic_id: addon.apotheosisjs.apotheosisjs-armor
kind: guide
addon_id: apotheosisjs
folders:
  - server_scripts
examples:
  - addon.apotheosisjs.apotheosisjs-armor.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Check base armor with Apothic Attributes installed.

## Syntax

`ApothAttributes.getBaseValue(player, attributeId)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `player` | `event.player` | Player affected by the operation. |
| `attributeId` | `'minecraft:armor'` | Attribute whose unmodified value is requested. |

`ApothAttributes.getBaseValue(player, attributeId)` reads the base value for the specified attribute. This example checks armor when a player joins.

## Example

```javascript
// Read the base value when a player joins.
PlayerEvents.loggedIn(event => {
	// Look up armor before modifiers.
	// Entity, attribute ID.
	const armor = ApothAttributes.getBaseValue(event.player, 'minecraft:armor')
	console.info('Base armor ' + armor)
})
```

## What it does

The server logs the base armor value. A character with no base armor logged zero.
