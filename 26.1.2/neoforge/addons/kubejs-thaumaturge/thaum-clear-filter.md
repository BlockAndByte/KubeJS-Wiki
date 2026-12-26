---
title: Clear a tube filter
topic_id: addon.kubejs-thaumaturge.thaum-clear-filter
kind: guide
addon_id: kubejs-thaumaturge
folders:
  - server_scripts
examples:
  - addon.kubejs-thaumaturge.thaum-clear-filter.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Remove the selected aspect from a copy of a tube filter.

## Syntax

`Essentia.withAspectFilter(stack, aspectId)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stack` | `Item.of('thaumaturge:tube_filter')` | Item stack to use. |
| `aspectId` | `'thaumaturge:aer'` | Identifies the aspect the operation acts on. |

`Essentia.withAspectFilter(stack, null)` returns a stack with the filter cleared.

## Example

```javascript
// Remove the selected aspect from a copy of a tube filter.
PlayerEvents.loggedIn(event => {
	// Select Aer.
	// Stack, aspect.
	const filter = Essentia.withAspectFilter(Item.of('thaumaturge:tube_filter'), 'thaumaturge:aer')
	// Clear the selection on a copy.
	// Stack, aspect.
	const blank = Essentia.withAspectFilter(filter, null)
	console.info('Filter cleared ' + (Essentia.aspectFilter(blank) == null))
})
```

## What it does

The new filter has no selected aspect.
