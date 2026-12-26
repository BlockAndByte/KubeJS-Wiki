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

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Compare socket count and gem compatibility with Apotheosis installed.

## Syntax

`ApothGem.setSockets(stack, count)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stack` | `blade` | Item stack to use. |
| `count` | `1` | Number of sockets to provide. |

`ApothGem.canSocket(stack, gem)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stack` | `blade` | Item stack to use. |
| `gem` | `stone` | Gem to test for compatibility with the socket. |

`ApothGem.setSockets(stack, count)` gives the sword one socket. `ApothGem.canSocket(stack, gem)` checks compatibility without inserting the gem.

## Example

```javascript
// Run after the player enters the world.
PlayerEvents.loggedIn(event => {
	// Prepare a sword with one socket.
	const blade = Item.of('minecraft:diamond_sword')
	// Stack, sockets.
	ApothGem.setSockets(blade, 1)

	// Check the gem against the available socket.
	// Gem ID, purity name.
	const stone = ApothGem.createGem('apotheosis:core/ballast', 'perfect')
	// Stack, gem stack.
	console.info('Gem fits ' + ApothGem.canSocket(blade, stone))
})
```

## What it does

The sword accepts Ballast. Check compatibility before inserting a gem. A diamond hoe reported a socket count but did not accept this gem.
