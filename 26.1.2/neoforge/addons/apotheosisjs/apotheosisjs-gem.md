---
title: Create a gem and read its purity
topic_id: addon.apotheosisjs.apotheosisjs-gem
kind: guide
addon_id: apotheosisjs
folders:
  - server_scripts
examples:
  - addon.apotheosisjs.apotheosisjs-gem.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Build a perfect Ballast gem with Apotheosis installed.

## Syntax

`ApothGem.createGem(id, purity)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'apotheosis:core/ballast'` | Type of gem to create. |
| `purity` | `'perfect'` | Purity assigned to the generated gem. |

`ApothGem.getGemPurity(stack)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stack` | `ballast` | Item stack to use. |

`ApothGem.createGem(id, purity)` builds a gem stack. Read back the purity with `ApothGem.getGemPurity(stack)`.

## Example

```javascript
// Run after the player enters the world.
PlayerEvents.loggedIn(event => {
	// Build the gem without giving it to the player.
	// Gem ID, purity name.
	const ballast = ApothGem.createGem('apotheosis:core/ballast', 'perfect')
	console.info('Ballast purity ' + ApothGem.getGemPurity(ballast))
})
```

## What it does

The gem carries perfect purity. Creating the stack does not place it in an inventory.
