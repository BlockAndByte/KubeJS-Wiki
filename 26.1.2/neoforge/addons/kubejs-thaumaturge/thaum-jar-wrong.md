---
title: Try draining a different aspect
topic_id: addon.kubejs-thaumaturge.thaum-jar-wrong
kind: guide
addon_id: kubejs-thaumaturge
folders:
  - server_scripts
examples:
  - addon.kubejs-thaumaturge.thaum-jar-wrong.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Request Ignis from a jar of Aer.

## Syntax

`drain.amountMoved()`

Pass the filled stack, the other aspect ID and the requested amount to `Essentia.drainItem`. Check `amountMoved()` for the result.

## Example

```javascript
// Request Ignis from a jar of Aer.
PlayerEvents.loggedIn(event => {
	// Use a fresh jar without changing the player's inventory.
	const jar = Item.of('thaumaturge:jar_normal')
	// Fill the jar with twelve units of Aer.
	// Stack, aspect, amount.
	const filled = Essentia.fillItem(jar, 'thaumaturge:aer', 12).resultingStack()
	// Try to drain Ignis.
	// Stack, aspect, amount.
	const drain = Essentia.drainItem(filled, 'thaumaturge:ignis', 3)
	console.info('Other drain ' + drain.amountMoved())
})
```

## What it does

No Ignis moves because the jar contains Aer.
