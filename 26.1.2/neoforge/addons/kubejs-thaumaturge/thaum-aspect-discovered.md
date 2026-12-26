---
title: Check discovered aspects
topic_id: addon.kubejs-thaumaturge.thaum-aspect-discovered
kind: guide
addon_id: kubejs-thaumaturge
folders:
  - server_scripts
examples:
  - addon.kubejs-thaumaturge.thaum-aspect-discovered.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Count the primal aspects discovered by the first player.

## Syntax

`AspectPools.isDiscovered(player, aspectId)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `player` | `event.player` | Player affected by the operation. |
| `aspectId` | `'thaumaturge:' + name` | Identifies the aspect the operation acts on. |

`AspectPools.isDiscovered(player, aspectId)` checks one ID. The example filters the six primal IDs and counts the matches.

This runs once per script load for the first player whose tick reaches the callback.

## Example

```javascript
// Run once on the first player tick after the script loads.
let aspectdiscoveredChecked = false

// Count the primal aspects discovered by the first player.
PlayerEvents.tick(event => {
	if (aspectdiscoveredChecked) return
	aspectdiscoveredChecked = true
	// List the six primal aspects.
	const names = ['aer', 'ignis', 'aqua', 'terra', 'ordo', 'perditio']
	// Keep only the aspects known to this player.
	// Player, aspect.
	const known = names.filter(name => AspectPools.isDiscovered(event.player, 'thaumaturge:' + name))
	event.player.tell('Primal aspects discovered ' + known.length)
	console.info('Known aspects ' + known.length)
})
```

## What it does

The test player knew all six primal aspects. Other players can have a different result.
