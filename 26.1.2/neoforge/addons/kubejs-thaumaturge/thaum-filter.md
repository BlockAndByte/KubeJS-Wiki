---
title: Change a tube filter
topic_id: addon.kubejs-thaumaturge.thaum-filter
kind: guide
addon_id: kubejs-thaumaturge
folders:
  - server_scripts
examples:
  - addon.kubejs-thaumaturge.thaum-filter.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Read the aspect on each copy of a tube filter.

## Syntax

`Essentia.withAspectFilter(stack, aspectId)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stack` | `Item.of('thaumaturge:tube_filter')` | Item stack to use. |
| `aspectId` | `'thaumaturge:aer'` | Identifies the aspect the operation acts on. |

`Essentia.withAspectFilter(stack, aspectId)` returns the updated stack. Compare the original and returned filters with `Essentia.aspectFilter`.

## Example

```javascript
// Read the aspect on each copy of a tube filter.
PlayerEvents.loggedIn(event => {
	// Start with a filter for Aer.
	// Stack, aspect.
	const air = Essentia.withAspectFilter(Item.of('thaumaturge:tube_filter'), 'thaumaturge:aer')
	// Select Ignis on a second copy.
	// Stack, aspect.
	const fire = Essentia.withAspectFilter(air, 'thaumaturge:ignis')
	console.info('Tube selections ' + Essentia.aspectFilter(air) + '/' + Essentia.aspectFilter(fire))
})
```

## What it does

The second filter selects Ignis. The first still selects Aer.
