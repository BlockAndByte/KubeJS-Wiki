---
title: Subtract vis from a wand
topic_id: addon.kubejs-thaumaturge.thaum-spend-vis
kind: guide
addon_id: kubejs-thaumaturge
folders:
  - server_scripts
examples:
  - addon.kubejs-thaumaturge.thaum-spend-vis.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Read the balance after two withdrawals.

## Syntax

`WandVis.setVis(stack, aspectId, amount)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stack` | `wand` | Item stack to use. |
| `aspectId` | `'thaumaturge:aer'` | Identifies the aspect the operation acts on. |
| `amount` | `75` | Amount of vis to store for this aspect. |

`WandVis.addVis(stack, aspectId, delta)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stack` | `wand` | Item stack to use. |
| `aspectId` | `'thaumaturge:aer'` | Identifies the aspect the operation acts on. |
| `delta` | `-25` | Signed change to the current vis amount. |

`WandVis.setVis(stack, aspectId, amount)` sets the initial charge. Use a negative delta in `WandVis.addVis(stack, aspectId, delta)` to spend it.

## Example

```javascript
// Read the balance after two withdrawals.
PlayerEvents.loggedIn(event => {
	// Create a temporary wand.
	const wand = Item.of('thaumaturge:wand')
	// Wand, aspect, centivis.
	WandVis.setVis(wand, 'thaumaturge:aer', 75)
	// Spend 25 centivis and keep the resulting balance.
	// Wand, aspect, centivis.
	const left = WandVis.addVis(wand, 'thaumaturge:aer', -25)
	// Request more than the remaining balance.
	// Wand, aspect, centivis.
	const end = WandVis.addVis(wand, 'thaumaturge:aer', -51)
	console.info('Aer balances ' + left + '/' + end)
})
```

## What it does

Subtracting 25 from 75 leaves 50. Subtracting another 51 stops at zero.
