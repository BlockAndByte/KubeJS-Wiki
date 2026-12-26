---
title: Compare two blood orbs at tier two
topic_id: addon.neovitae.neovitae-orb
kind: guide
addon_id: neovitae
folders:
  - server_scripts
examples:
  - addon.neovitae.neovitae-orb.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Use a minimum tier to test which blood orbs qualify.

## Syntax

`orb.test(stack)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stack` | `Item.of('neovitae:blood_orb_apprentice')` | Item stack to use. |

Pass the `neovitae:orb_tier` ingredient type and `tier: 2` to `Ingredient.of`. Call `orb.test(stack)` with each orb.

## Example

```javascript
// Check two orbs after a player joins.
PlayerEvents.loggedIn(event => {
	// Require tier two or higher.
	const orb = Ingredient.of({ 'neoforge:ingredient_type': 'neovitae:orb_tier', tier: 2 })
	console.info('Apprentice matches ' + orb.test(Item.of('neovitae:blood_orb_apprentice')))
	console.info('Magician matches ' + orb.test(Item.of('neovitae:blood_orb_magician')))
})
```

## What it does

The Apprentice orb is tier one and returns false. The Magician orb is tier two and returns true.
