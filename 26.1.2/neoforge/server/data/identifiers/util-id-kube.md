---
title: Apply the KubeJS namespace
topic_id: core.server.util-id-kube
kind: guide
folders:
  - server_scripts
examples:
  - core.server.util-id-kube.example
section: Server scripts
related:
  - core.server.util-id-resource
  - core.server.util-id-key
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ServerEvents.loaded(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.loaded` fires. |

`ID.kjsString(kjsString)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `kjsString` | `'garden'` | Path that receives the kubejs namespace when none is supplied. |

Runs when the server finishes loading.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info('util-id-kube ' + ID.kjsString('garden'))
})
```

## What it does

Adds `kubejs` when the input has no namespace. The result is `kubejs:garden`.
