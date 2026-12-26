---
title: Find the material for a rarity
topic_id: addon.apotheosisjs.apotheosisjs-rarity
kind: guide
addon_id: apotheosisjs
folders:
  - server_scripts
examples:
  - addon.apotheosisjs.apotheosisjs-rarity.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Use the material item to look up a rarity with Apotheosis installed.

## Syntax

`ApothAffix.getRarityMaterial(rarityId)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `rarityId` | `'apotheosis:rare'` | Rarity whose associated material should be returned. |

`ApothAffix.getRarityMaterial(rarityId)` returns the material. Pass its default stack to `ApothAffix.getMaterialRarity` for the reverse lookup.

## Example

```javascript
// Read the conversion in both directions when a player joins.
PlayerEvents.loggedIn(event => {
	// Get the material corresponding to rare equipment.
	const material = ApothAffix.getRarityMaterial('apotheosis:rare')
	console.info('Material rarity ' + ApothAffix.getMaterialRarity(material.defaultInstance))
})
```

## What it does

The default stack of the returned material resolves back to the rare equipment tier.
