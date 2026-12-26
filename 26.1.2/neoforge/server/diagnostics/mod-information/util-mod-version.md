---
title: Read a mod version
topic_id: core.server.util-mod-version
kind: guide
folders:
  - server_scripts
examples:
  - core.server.util-mod-version.example
section: Server scripts
related:
  - core.server.util-mod-id
  - core.server.util-mod-name
  - core.server.util-mod-info
  - core.server.util-mod-list
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`Platform.getInfo(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'neoforge'` | Identifies the entry. |

Read `Platform.getInfo('neoforge').version` when the server loads. Use the mod ID as the lookup key.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info('util-mod-version ' + Platform.getInfo('neoforge').version)
})
```

## What it does

The NeoForge entry in this test reported version `26.1.2.130`.
