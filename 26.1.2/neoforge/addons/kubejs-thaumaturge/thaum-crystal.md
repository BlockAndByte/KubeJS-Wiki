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

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Check the count and aspect of a crystal stack.

## Syntax

`Essentia.crystal(aspectId, count)` builds the stack. `Essentia.crystalAspect(stack)` reads its aspect.

## Example

```javascript
// Check the count and aspect of a crystal stack.
PlayerEvents.loggedIn(event => {
	// Make seven Ignis crystals in memory.
	// Aspect, count.
	const crystals = Essentia.crystal('thaumaturge:ignis', 7)
	console.info('Fire crystals ' + crystals.getCount() + '/' + Essentia.crystalAspect(crystals))
})
```

## What it does

The stack contains seven Ignis crystals. It stays outside the player inventory.

A separate stack of three Aer crystals reported the Aer aspect. For transfer checks, see [Fill a jar to its limit](thaum-jar-limit.md#comparing-containers).
