---
title: Read the aspect of an essentia crystal
topic_id: addon.kubejs-thaumaturge.thaumaturge-aspect
kind: guide
addon_id: kubejs-thaumaturge
folders:
  - server_scripts
examples:
  - addon.kubejs-thaumaturge.thaumaturge-aspect.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Create Aer crystals and identify their aspect.

## Syntax

`Essentia.crystalAspect(stack)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stack` | `airCrystals` | Item stack to use. |

`Essentia.crystalAspect(stack)` returns the aspect ID stored on the crystal stack.

## Example

```javascript
// Run after the player enters the world.
PlayerEvents.loggedIn(event => {
	// Build three crystals of the same aspect.
	// Aspect, count.
	const airCrystals = Essentia.crystal('thaumaturge:aer', 3)
	console.info('Crystal aspect ' + Essentia.crystalAspect(airCrystals))
})
```

## What it does

The crystal stack reports thaumaturge:aer. The lookup reads the aspect from the stack.
