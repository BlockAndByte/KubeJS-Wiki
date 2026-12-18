---
title: Check whether a gem fits
topic_id: addon.apotheosisjs.apotheosisjs-sockets
kind: guide
addon_id: apotheosisjs
folders:
  - server_scripts
examples:
  - addon.apotheosisjs.apotheosisjs-sockets.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Compare socket count and gem compatibility with Apotheosis installed.

```javascript
// Run after the player enters the world.
PlayerEvents.loggedIn(event => {
	// Prepare a sword with one socket.
	const blade = Item.of('minecraft:diamond_sword')
	ApothGem.setSockets(blade, 1)

	// Check the gem against the available socket.
	const stone = ApothGem.createGem('apotheosis:core/ballast', 'perfect')
	console.info('Gem fits ' + ApothGem.canSocket(blade, stone))
})
```

## What it does

The sword accepts Ballast. Check compatibility before inserting a gem. A diamond hoe reported a socket count but did not accept this gem.
