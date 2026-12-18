---
layout: wiki
title: "Create a pattern scroll"
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Prepare a scroll for the Gemset Ring pattern.

```javascript
// Look up a pattern after the server loads its data.
PlayerEvents.loggedIn(event => {
	// Build a scroll without unlocking the pattern.
	const scroll = IronsJewelry.createPatternScroll(event.server, 'irons_jewelry:gemset_ring')
	console.info('Ring scroll created ' + !scroll.empty)
})
```

## What it does

The pattern produced a nonempty scroll. Creating the stack does not give it to the player.
