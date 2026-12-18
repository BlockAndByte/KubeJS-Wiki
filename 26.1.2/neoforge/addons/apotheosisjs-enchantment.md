---
title: Read the configured enchantment limit
topic_id: addon.apotheosisjs.apotheosisjs-enchantment
kind: guide
addon_id: apotheosisjs
folders:
  - server_scripts
examples:
  - addon.apotheosisjs.apotheosisjs-enchantment.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Look up Sharpness with Apothic Enchanting installed.

```javascript
// Query enchantment data after a player joins.
PlayerEvents.loggedIn(event => {
	// Read the settings for Sharpness in this world.
	const limits = ApothEnchant.getEnchantmentInfo(event.player.level, 'minecraft:sharpness')
	console.info('Sharpness level limit ' + limits.get('maxLevel'))
})
```

## What it does

The server logs the configured maximum. The tested configuration returned 9. Other configurations can set a different limit.
