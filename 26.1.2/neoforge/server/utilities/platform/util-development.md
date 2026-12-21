---
title: Check the development environment
topic_id: core.server.util-development
kind: guide
folders:
  - server_scripts
examples:
  - core.server.util-development.example
section: Server scripts
related:
  - core.server.util-data-generation
  - core.server.util-loader
  - core.server.util-client
  - core.server.util-thread
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

Read `Platform.developmentEnvironment` when the server loads. The logged value describes this run.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info('util-development ' + Platform.developmentEnvironment)
})
```

## What it does

The isolated NeoForge development server returned `true`. A launcher installation can return a different value.
