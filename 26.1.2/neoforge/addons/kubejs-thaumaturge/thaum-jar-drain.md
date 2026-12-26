---
title: Drain a partially filled jar
topic_id: addon.kubejs-thaumaturge.thaum-jar-drain
kind: guide
addon_id: kubejs-thaumaturge
folders:
  - server_scripts
examples:
  - addon.kubejs-thaumaturge.thaum-jar-drain.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Ask for more Aer than the jar contains.

## Syntax

`Essentia.drainItem(stack, aspectId, requestedAmount)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stack` | `filled` | Item stack to use. |
| `aspectId` | `'thaumaturge:aer'` | Identifies the aspect the operation acts on. |
| `requestedAmount` | `15` | Amount requested from the item. |

`drain.amountMoved()`

`Essentia.drainItem(stack, aspectId, requestedAmount)` returns a transfer result. Check `amountMoved()` for the actual quantity.

## Example

```javascript
// Ask for more Aer than the jar contains.
PlayerEvents.loggedIn(event => {
	// Use a fresh jar without changing the player's inventory.
	const jar = Item.of('thaumaturge:jar_normal')
	// Fill the jar with twelve units of Aer.
	// Stack, aspect, amount.
	const filled = Essentia.fillItem(jar, 'thaumaturge:aer', 12).resultingStack()
	// Drain the available Aer.
	// Stack, aspect, amount.
	const drain = Essentia.drainItem(filled, 'thaumaturge:aer', 15)
	console.info('Jar drain ' + drain.amountMoved())
})
```

## What it does

The request asks for fifteen units. The jar supplies the twelve it contains.
