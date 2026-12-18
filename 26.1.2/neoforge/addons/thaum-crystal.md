---
title: Build an essentia crystal stack
topic_id: addon.kubejs-thaumaturge.thaum-crystal
kind: guide
addon_id: kubejs-thaumaturge
folders:
  - server_scripts
examples:
  - addon.kubejs-thaumaturge.thaum-crystal.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Check the count and aspect of a crystal stack.

```javascript
// Check the count and aspect of a crystal stack.
PlayerEvents.loggedIn(event => {
	// Make seven Ignis crystals in memory.
	const crystals = Essentia.crystal('thaumaturge:ignis', 7)
	console.info('Fire crystals ' + crystals.getCount() + '/' + Essentia.crystalAspect(crystals))
})
```

## What it does

The stack contains seven Ignis crystals. It stays outside the player inventory.
