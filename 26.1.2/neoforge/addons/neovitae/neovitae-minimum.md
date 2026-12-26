---
title: Check one Magician orb against two minimum tiers
topic_id: addon.neovitae.neovitae-minimum
kind: guide
addon_id: neovitae
folders:
  - server_scripts
examples:
  - addon.neovitae.neovitae-minimum.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Compare two minimum tier requirements using the same Magician orb.

## Syntax

`minimum(tier).test(stack)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `tier` | `2` | Material tier to use. |
| `stack` | `magician` | Item stack to use. |

`minimum(tier)` is a local helper. It creates a `neovitae:orb_tier` ingredient for the requested minimum. Compare the same stack with `.test(stack)` at two thresholds.

## Example

```javascript
// Check minimum tiers when a player joins.
PlayerEvents.loggedIn(event => {
	// Create one Magician orb for both checks.
	const magician = Item.of('neovitae:blood_orb_magician')
	// Build an ingredient for the requested minimum.
	const minimum = tier => Ingredient.of({ 'neoforge:ingredient_type': 'neovitae:orb_tier', tier: tier })
	console.info('Orb thresholds ' + minimum(2).test(magician) + '/' + minimum(3).test(magician))
})
```

## What it does

A Magician orb meets a minimum of two and fails a minimum of three.
