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

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Use a rare chestplate for the Adamantine affix with Apotheosis installed.

## Syntax

`ApothAffix.applyAffix(stack, affixId, level)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stack` | `plate` | Item stack to use. |
| `affixId` | `affixId` | Affix to apply to the item. |
| `level` | `0.5` | Numeric level stored on the affix. |

`ApothAffix.getAffixLevel(stack, affixId)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stack` | `plate` | Item stack to use. |
| `affixId` | `affixId` | Affix whose level is being queried. |

`ApothAffix.applyAffix(stack, affixId, level)` applies the affix after setting the rarity. Use `getAffixLevel(stack, affixId)` to check the stored value.

## Example

```javascript
// Run after the player enters the world.
PlayerEvents.loggedIn(event => {
	// Prepare rare armor for the affix.
	const plate = Item.of('minecraft:diamond_chestplate')
	// Stack, rarity ID.
	ApothAffix.setRarity(plate, 'apotheosis:rare')

	// Apply Adamantine and read the stored level.
	const affixId = 'apotheosis:armor/attribute/adamantine'
	// Stack, affix ID, level.
	ApothAffix.applyAffix(plate, affixId, 0.5)
	// Stack, affix ID.
	console.info('Adamantine level ' + ApothAffix.getAffixLevel(plate, affixId))
})
```

## What it does

The stored level is 0.5. Check the level after applying an affix. On common armor the call returned true but the level was absent.
