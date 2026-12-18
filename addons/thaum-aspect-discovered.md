---
layout: wiki
title: "Check discovered aspects"
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Count the primal aspects discovered by the first player.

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
	const known = names.filter(name => AspectPools.isDiscovered(event.player, 'thaumaturge:' + name))
	event.player.tell('Primal aspects discovered ' + known.length)
	console.info('Known aspects ' + known.length)
})
```

## What it does

The test player knew all six primal aspects. Other players can have a different result.
