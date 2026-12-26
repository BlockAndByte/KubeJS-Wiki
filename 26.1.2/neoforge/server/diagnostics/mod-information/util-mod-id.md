---
title: Read a mod identifier
topic_id: core.server.util-mod-id
kind: guide
folders:
  - server_scripts
examples:
  - core.server.util-mod-id.example
section: Server scripts
related:
  - core.server.util-mod-info
  - core.server.util-mod-name
  - core.server.util-mod-version
  - core.server.util-mod-list
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`Platform.getInfo(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'neoforge'` | Identifies the entry. |

Read `Platform.getInfo('neoforge').id` when the server loads. Use the mod ID as the lookup key.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info('util-mod-id ' + Platform.getInfo('neoforge').id)
})
```

## What it does

The loader mod entry reports the ID `neoforge`.
