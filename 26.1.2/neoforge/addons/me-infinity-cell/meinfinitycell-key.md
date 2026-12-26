---
title: Compare item keys
topic_id: addon.me-infinity-cell.meinfinitycell-key
kind: guide
addon_id: me-infinity-cell
folders:
  - server_scripts
examples:
  - addon.me-infinity-cell.meinfinitycell-key.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Compare a direct item key and a key obtained from a stack supplier.

## Syntax

`AEKeyHelper.item(id).get()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'minecraft:stick'` | Item identifier used by the builder. |

`AEKeyHelper.ofItem(supplier).get()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `supplier` | `() => { … }` | Function that supplies the response when needed. |

Use `AEKeyHelper.item(id)` for an item ID or `AEKeyHelper.ofItem(supplier)` for a function returning a stack. Compare the resulting keys.

## Example

```javascript
// Compare two ways to identify an item when a player joins.
PlayerEvents.loggedIn(event => {
	// Resolve a key from the item ID.
	const byId = AEKeyHelper.item('minecraft:stick').get()
	// Resolve a key from a supplied stack.
	const byStack = AEKeyHelper.ofItem(() => Item.of('minecraft:stick')).get()
	console.info('Same stick key ' + byId.equals(byStack))
})
```

## What it does

The two keys identify the same item. This comparison does not register a storage cell.

See [Compare fluid keys](meinfinitycell-fluid.md) for water and [Supply items and fluids from one cell](meinfinitycell-multiple.md) for the displayed cell name.
