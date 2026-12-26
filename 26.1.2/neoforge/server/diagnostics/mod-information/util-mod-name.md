---
title: Read a mod name
topic_id: core.server.util-mod-name
kind: guide
folders:
  - server_scripts
examples:
  - core.server.util-mod-name.example
section: Server scripts
related:
  - core.server.util-mod-info
  - core.server.util-mod-id
  - core.server.util-mod-version
  - core.server.util-mod-list
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`Platform.getInfo(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'neoforge'` | Identifies the entry. |

Read `Platform.getInfo('neoforge').name` when the server loads. Use the mod ID as the lookup key.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info('util-mod-name ' + Platform.getInfo('neoforge').name)
})
```

## What it does

The loader entry’s display name is `NeoForge`.
