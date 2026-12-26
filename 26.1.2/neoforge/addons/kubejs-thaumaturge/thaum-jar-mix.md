---
title: Check a jar for a second aspect
topic_id: addon.kubejs-thaumaturge.thaum-jar-mix
kind: guide
addon_id: kubejs-thaumaturge
folders:
  - server_scripts
examples:
  - addon.kubejs-thaumaturge.thaum-jar-mix.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Try adding Ignis to a jar containing Aer.

## Syntax

`Essentia.fillItem(stack, aspectId, amount).resultingStack()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stack` | `jar` | Item stack to use. |
| `aspectId` | `'thaumaturge:aer'` | Aspect to transfer into the item. |
| `amount` | `12` | Quantity offered to the item. |

`Essentia.fillItem(stack, aspectId, amount)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stack` | `filled` | Item stack to use. |
| `aspectId` | `'thaumaturge:ignis'` | Aspect to transfer into the item. |
| `amount` | `2` | Quantity offered to the item. |

Use the `resultingStack()` from the first fill in `Essentia.fillItem(stack, aspectId, amount)`. Request a second aspect without draining the first.

## Example

```javascript
// Try adding Ignis to a jar containing Aer.
PlayerEvents.loggedIn(event => {
	// Use a fresh jar without changing the player's inventory.
	const jar = Item.of('thaumaturge:jar_normal')
	// Fill the jar with twelve units of Aer.
	// Stack, aspect, amount.
	const filled = Essentia.fillItem(jar, 'thaumaturge:aer', 12).resultingStack()
	// Try a different aspect.
	// Stack, aspect, amount.
	const second = Essentia.fillItem(filled, 'thaumaturge:ignis', 2)
	console.info('Jar mixed ' + second.amountMoved())
})
```

## What it does

The normal jar accepts no Ignis while it contains Aer.
