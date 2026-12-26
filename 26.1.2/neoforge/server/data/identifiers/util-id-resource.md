---
title: Build a resource path
topic_id: core.server.util-id-resource
kind: guide
folders:
  - server_scripts
examples:
  - core.server.util-id-resource.example
section: Server scripts
related:
  - core.server.util-id-kube
  - core.server.util-id-key
  - core.server.util-id-default-flag
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ServerEvents.loaded(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.loaded` fires. |

`ID.resourcePath(resourcePath)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `resourcePath` | `'minecraft:block/stone'` | Identifier whose path should be returned. |

Runs when the server finishes loading.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info('util-id-resource ' + ID.resourcePath('minecraft:block/stone'))
})
```

## What it does

Reads the resource path `block/stone`.
