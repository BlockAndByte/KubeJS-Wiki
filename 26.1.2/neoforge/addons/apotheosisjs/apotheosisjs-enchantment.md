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

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Look up Sharpness with Apothic Enchanting installed.

## Syntax

`ApothEnchant.getEnchantmentInfo(level, enchantmentId)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `level` | `event.player.level` | World where the operation takes place. |
| `enchantmentId` | `'minecraft:sharpness'` | Enchantment whose properties should be returned. |

`ApothEnchant.getEnchantmentInfo(level, enchantmentId)` returns the configured settings. Read the `maxLevel` entry for Sharpness.

## Example

```javascript
// Query enchantment data after a player joins.
PlayerEvents.loggedIn(event => {
	// Read the settings for Sharpness in this world.
	// Level, enchantment ID.
	const limits = ApothEnchant.getEnchantmentInfo(event.player.level, 'minecraft:sharpness')
	console.info('Sharpness level limit ' + limits.get('maxLevel'))
})
```

## What it does

The server logs the configured maximum. The tested configuration returned 9. Other configurations can set a different limit.

## Enchantment library deposits

The configured maximum and the points stored in a library are separate values. In a separate deposit test, canceling the deposit kept the points total unchanged even though the helper returned `true`.
