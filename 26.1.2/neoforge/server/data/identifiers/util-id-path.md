---
title: Read an identifier path
topic_id: core.server.util-id-path
kind: guide
folders:
  - server_scripts
examples:
  - core.server.util-id-path.example
section: Server scripts
related:
  - core.server.util-id-namespace
  - core.server.util-uuid
  - core.server.util-id-short
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ServerEvents.loaded(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.loaded` fires. |

`ID.path(path)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `path` | `'minecraft:block/stone'` | Location of the resource or file. |

Runs when the server finishes loading.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info('util-id-path ' + ID.path('minecraft:block/stone'))
})
```

## What it does

Returns `block/stone` without the namespace.

For the part before the colon, see [read the namespace](util-id-namespace.md).
