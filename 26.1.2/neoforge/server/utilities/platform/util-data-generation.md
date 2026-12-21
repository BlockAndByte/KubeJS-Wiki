---
title: Check for data generation
topic_id: core.server.util-data-generation
kind: guide
folders:
  - server_scripts
examples:
  - core.server.util-data-generation.example
section: Server scripts
related:
  - core.server.util-loader
  - core.server.util-development
  - core.server.util-client
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

Read `Platform.generatingData` when the server loads. The logged value describes this run.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info('util-data-generation ' + Platform.generatingData)
})
```

## What it does

The normal test server returned `false` for data generation.
