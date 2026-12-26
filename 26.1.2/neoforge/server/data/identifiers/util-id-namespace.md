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

`ID.namespace(namespace)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `namespace` | `'minecraft:diamond_hoe'` | Resource identifier whose namespace should be returned. |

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
