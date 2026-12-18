---
title: Apply an armor affix and check its level
topic_id: addon.apotheosisjs.apotheosisjs-inspect-affix
kind: guide
addon_id: apotheosisjs
folders:
  - server_scripts
examples:
  - addon.apotheosisjs.apotheosisjs-inspect-affix.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Use a rare chestplate for the Adamantine affix with Apotheosis installed.

```javascript
// Run after the player enters the world.
PlayerEvents.loggedIn(event => {
	// Prepare rare armor for the affix.
	const plate = Item.of('minecraft:diamond_chestplate')
	ApothAffix.setRarity(plate, 'apotheosis:rare')

	// Apply Adamantine and read the stored level.
	const affixId = 'apotheosis:armor/attribute/adamantine'
	ApothAffix.applyAffix(plate, affixId, 0.5)
	console.info('Adamantine level ' + ApothAffix.getAffixLevel(plate, affixId))
})
```

## What it does

The stored level is 0.5. Check the level after applying an affix. On common armor the call returned true but the level was absent.
