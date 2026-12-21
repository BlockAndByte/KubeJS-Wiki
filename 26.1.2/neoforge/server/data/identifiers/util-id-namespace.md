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
  - core.server.util-id-reader
  - core.server.util-id-path
  - core.server.util-uuid
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ServerEvents.loaded(callback)`

Runs when the server finishes loading.

`ID.namespace('minecraft:diamond_hoe')`

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info('util-id-namespace ' + ID.namespace('minecraft:diamond_hoe'))
})
```

## What it does

Returns the namespace `minecraft`.
