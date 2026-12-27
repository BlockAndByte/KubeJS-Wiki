---
title: Read an identifier namespace
topic_id: core.server.util-id-namespace
kind: guide
folders:
  - server_scripts
examples:
  - core.server.util-id-namespace.example
section: Server scripts
related:
  - core.server.util-id-default
  - core.server.util-id-path
  - core.server.util-uuid
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ServerEvents.loaded(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.loaded` fires. |

`ID.namespace(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'minecraft:diamond_hoe'` | Supplies the full identifier. The part before the colon is the namespace. |

Runs when the server finishes loading.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info('util-id-namespace ' + ID.namespace('minecraft:diamond_hoe'))
})
```

## What it does

Returns the namespace `minecraft`.

To read the part after the colon, see [read the identifier path](util-id-path.md).
