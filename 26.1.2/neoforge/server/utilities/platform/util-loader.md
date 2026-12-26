---
title: Check the active mod loader
topic_id: core.server.util-loader
kind: guide
folders:
  - server_scripts
examples:
  - core.server.util-loader.example
section: Server scripts
related:
  - core.server.util-data-generation
  - core.server.util-development
  - core.server.util-client
  - core.server.util-thread
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ServerEvents.loaded(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.loaded` fires. |

Runs when the server finishes loading.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info('util-loader ' + (Platform.forge + ' / ' + Platform.fabric))
})
```

## What it does

On this NeoForge build, `Platform.forge` is `true` and `Platform.fabric` is `false`.
