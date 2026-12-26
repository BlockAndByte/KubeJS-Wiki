---
title: Reuse a drained jar
topic_id: addon.kubejs-thaumaturge.thaum-jar-reuse
kind: guide
addon_id: kubejs-thaumaturge
folders:
  - server_scripts
examples:
  - addon.kubejs-thaumaturge.thaum-jar-reuse.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Switch a normal jar from Aer to Ignis after emptying it.

## Syntax

`Essentia.fillItem(stack, aspectId, amount).resultingStack()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stack` | `jar` | Item stack to use. |
| `aspectId` | `'thaumaturge:aer'` | Aspect to transfer into the item. |
| `amount` | `12` | Quantity offered to the item. |

`Essentia.drainItem(stack, aspectId, requestedAmount).resultingStack()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stack` | `filled` | Item stack to use. |
| `aspectId` | `'thaumaturge:aer'` | Identifies the aspect the operation acts on. |
| `requestedAmount` | `12` | Amount requested from the item. |

Chain `Essentia.fillItem`, `Essentia.drainItem` and another fill. Use `resultingStack()` between transfers to carry the changed contents forward.

## Example

```javascript
// Switch a normal jar from Aer to Ignis after emptying it.
PlayerEvents.loggedIn(event => {
	// Use a fresh jar without changing the player's inventory.
	const jar = Item.of('thaumaturge:jar_normal')
	// Fill the jar with twelve units of Aer.
	// Stack, aspect, amount.
	const filled = Essentia.fillItem(jar, 'thaumaturge:aer', 12).resultingStack()
	// Keep the stack returned by the drain.
	// Stack, aspect, amount.
	const empty = Essentia.drainItem(filled, 'thaumaturge:aer', 12).resultingStack()
	// Add Ignis to the empty jar.
	// Stack, aspect, amount.
	const next = Essentia.fillItem(empty, 'thaumaturge:ignis', 6)
	console.info('Reused jar ' + next.amountMoved())
})
```

## What it does

The emptied jar accepts six units of Ignis. Each operation uses the stack returned by the previous one.
