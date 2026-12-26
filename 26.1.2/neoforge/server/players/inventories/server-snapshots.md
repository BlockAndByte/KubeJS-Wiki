---
title: Check stored inventory snapshots
topic_id: core.server.server-snapshots
kind: guide
folders:
  - server_scripts
examples:
  - core.server.server-snapshots.example
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`event.server.restoreInventories().size()`

`ServerEvents.loaded(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.loaded` fires. |

`event.server.restoreInventories().size()` counts restoration entries. Zero also passes this check.

Runs when the server finishes loading.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info('server-snapshots ' + (event.server.restoreInventories().size() >= 0))
})
```

## What it does

Reads the size of the server’s inventory restoration map. A nonnegative size returns `true`. This example leaves the map unchanged.
