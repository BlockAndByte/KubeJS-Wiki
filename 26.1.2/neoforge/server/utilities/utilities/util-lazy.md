---
title: Cache a calculated value
topic_id: core.server.util-lazy
kind: guide
folders:
  - server_scripts
examples:
  - core.server.util-lazy.example
section: Server scripts
related:
  - core.server.util-random
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`Utils.lazy(supplier)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `supplier` | `() => { … }` | Function that supplies the response when needed. |

`value.get()`

`Utils.lazy(supplier)` postpones evaluation until `get()`. The counter increments when the supplier runs.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Set the initial calls value.
	let calls = 0
	// Defer the counter increment until the value is requested.
	const value = Utils.lazy(() => ++calls)
	console.info('util-lazy ' + (value.get() + ' / ' + value.get() + ' / ' + calls))
})
```

## What it does

Two reads returned one. The counter shows that the supplier ran once.
