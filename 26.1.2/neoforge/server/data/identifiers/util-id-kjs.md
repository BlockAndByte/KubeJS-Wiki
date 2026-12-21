---
title: Create a KubeJS identifier
topic_id: core.server.util-id-kjs
kind: guide
folders:
  - server_scripts
examples:
  - core.server.util-id-kjs.example
section: Server scripts
related:
  - core.server.util-id-key
  - core.server.util-id-default-flag
  - core.server.util-id-mc
  - core.server.util-id-url
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ServerEvents.loaded(callback)`

Runs when the server finishes loading.

`ID.kjs('garden')`

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info('util-id-kjs ' + ID.kjs('garden'))
})
```

## What it does

Builds the identifier `kubejs:garden`.
