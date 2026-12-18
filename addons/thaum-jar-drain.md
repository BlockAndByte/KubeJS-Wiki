---
layout: wiki
title: "Drain a partially filled jar"
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Ask for more Aer than the jar contains.

```javascript
// Ask for more Aer than the jar contains.
PlayerEvents.loggedIn(event => {
	// Use a fresh jar without changing the player's inventory.
	const jar = Item.of('thaumaturge:jar_normal')
	// Fill the jar with twelve units of Aer.
	const filled = Essentia.fillItem(jar, 'thaumaturge:aer', 12).resultingStack()
	// Drain the available Aer.
	const drain = Essentia.drainItem(filled, 'thaumaturge:aer', 15)
	console.info('Jar drain ' + drain.amountMoved())
})
```

## What it does

The request asks for fifteen units. The jar supplies the twelve it contains.
