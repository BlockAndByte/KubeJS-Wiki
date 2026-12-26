---
title: Compare fluid keys
topic_id: addon.me-infinity-cell.meinfinitycell-fluid
kind: guide
addon_id: me-infinity-cell
folders:
  - server_scripts
examples:
  - addon.me-infinity-cell.meinfinitycell-fluid.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Compare water keys obtained from an ID and a fluid stack.

## Syntax

`AEKeyHelper.fluid(id).get()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'minecraft:water'` | Identifies the entry. |

`AEKeyHelper.ofFluid(supplier).get()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `supplier` | `() => { … }` | Function that supplies the response when needed. |

Compare `AEKeyHelper.fluid(id)` with `AEKeyHelper.ofFluid(supplier)` for a function returning a water stack.

## Example

```javascript
// Compare fluid keys when a player enters the world.
PlayerEvents.loggedIn(event => {
	// Resolve the water key by ID.
	const waterId = AEKeyHelper.fluid('minecraft:water').get()
	// Resolve the key from a bucket of water.
	// Fluid ID, amount in mB.
	const byFluid = AEKeyHelper.ofFluid(() => Fluid.of('minecraft:water', 1000)).get()
	console.info('Same water key ' + byFluid.equals(waterId))
})
```

## What it does

Both methods produce an equal water key. No fluid is inserted or extracted.
