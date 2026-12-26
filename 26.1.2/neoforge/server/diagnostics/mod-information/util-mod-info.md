---
title: Look up mod information
topic_id: core.server.util-mod-info
kind: guide
folders:
  - server_scripts
examples:
  - core.server.util-mod-info.example
section: Server scripts
related:
  - core.server.util-mod-id
  - core.server.util-mod-name
  - core.server.util-mod-list
  - core.server.util-mod-version
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`Platform.getInfo(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs'` | Identifies the entry. |

Read `Platform.getInfo('kubejs').name` when the server loads. Use the mod ID as the lookup key.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info('util-mod-info ' + Platform.getInfo('kubejs').name)
})
```

## What it does

The `name` property of the KubeJS entry reads `KubeJS`.
