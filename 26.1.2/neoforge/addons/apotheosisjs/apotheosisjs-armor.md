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
