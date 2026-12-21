---
title: Encode an identifier for a URL
topic_id: core.server.util-id-url
kind: guide
folders:
  - server_scripts
examples:
  - core.server.util-id-url.example
section: Server scripts
related:
  - core.server.util-id-kjs
  - core.server.util-id-mc
  - core.server.util-id-default
  - core.server.util-id-reader
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ServerEvents.loaded(callback)`

Runs when the server finishes loading.

`ID.url('minecraft:block/stone')`

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info('util-id-url ' + ID.url('minecraft:block/stone'))
})
```

## What it does

The encoded result is `minecraft/block%2Fstone`. The embedded slash becomes `%2F`.
