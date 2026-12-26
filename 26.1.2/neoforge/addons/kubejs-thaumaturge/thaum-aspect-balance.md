---
title: Read an aspect balance
topic_id: addon.kubejs-thaumaturge.thaum-aspect-balance
kind: guide
addon_id: kubejs-thaumaturge
folders:
  - server_scripts
examples:
  - addon.kubejs-thaumaturge.thaum-aspect-balance.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Tell the first player how much Aer they have.

## Syntax

`AspectPools.amount(player, aspectId)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `player` | `event.player` | Player affected by the operation. |
| `aspectId` | `'thaumaturge:aer'` | Identifies the aspect the operation acts on. |

`AspectPools.amount(player, aspectId)` reads the current amount of one aspect.

This runs once per script load for the first player whose tick reaches the callback.

## Example

```javascript
// Run once on the first player tick after the script loads.
let aspectbalanceChecked = false

// Tell the first player how much Aer they have.
PlayerEvents.tick(event => {
	if (aspectbalanceChecked) return
	aspectbalanceChecked = true
	// Read this player's current Aer pool.
	// Player, aspect.
	const balance = AspectPools.amount(event.player, 'thaumaturge:aer')
	event.player.tell('Aer balance ' + balance)
	console.info('Balance read ' + Number.isInteger(balance))
})
```

## What it does

The script reads a whole number from the player’s aspect pool. Your balance depends on your progress.
