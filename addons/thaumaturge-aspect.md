---
layout: wiki
title: "Read the aspect of an essentia crystal"
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Create Aer crystals and identify their aspect.

```javascript
// Run after the player enters the world.
PlayerEvents.loggedIn(event => {
	// Build three crystals of the same aspect.
	const airCrystals = Essentia.crystal('thaumaturge:aer', 3)
	console.info('Crystal aspect ' + Essentia.crystalAspect(airCrystals))
})
```

## What it does

The crystal stack reports thaumaturge:aer. The lookup reads the aspect from the stack.
