---
layout: wiki
title: "Create a gem and read its purity"
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Build a perfect Ballast gem with Apotheosis installed.

```javascript
// Run after the player enters the world.
PlayerEvents.loggedIn(event => {
	// Build the gem without giving it to the player.
	const ballast = ApothGem.createGem('apotheosis:core/ballast', 'perfect')
	console.info('Ballast purity ' + ApothGem.getGemPurity(ballast))
})
```

## What it does

The gem carries perfect purity. Creating the stack does not place it in an inventory.
