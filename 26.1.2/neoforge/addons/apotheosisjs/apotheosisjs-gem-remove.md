---
title: Remove a socketed gem
topic_id: addon.apotheosisjs.apotheosisjs-gem-remove
kind: guide
addon_id: apotheosisjs
folders:
  - server_scripts
examples:
  - addon.apotheosisjs.apotheosisjs-gem-remove.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Recover a Ballast gem from the first socket of a sword with Apotheosis installed.

## Syntax

`ApothGem.removeGem(stack, index)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stack` | `filled` | Item stack to use. |
| `index` | `0` | Position in the collection. |

`ApothGem.removeGem(stack, index)` returns the gem removed from the indicated socket. Index zero selects the first socket.

## Example

```javascript
// Insert and recover one gem when a player joins.
PlayerEvents.loggedIn(event => {
	// Give a test sword one socket.
	const sword = Item.of('minecraft:diamond_sword')
	// Stack, sockets.
	ApothGem.setSockets(sword, 1)
	// Keep the returned sword after inserting the gem.
	// ApothGem.socketGem: stack, gem stack. ApothGem.createGem: gem ID, purity name.
	const filled = ApothGem.socketGem(sword, ApothGem.createGem('apotheosis:core/ballast', 'perfect'))
	// Remove the gem from the first socket.
	// Stack, slot index.
	const removed = ApothGem.removeGem(filled, 0)
	console.info('Recovered gem ' + ApothGem.getGemId(removed) + '/' + ApothGem.hasEmptySockets(filled))
})
```

## What it does

Slot zero returns the Ballast gem and the sword has an empty socket again.
