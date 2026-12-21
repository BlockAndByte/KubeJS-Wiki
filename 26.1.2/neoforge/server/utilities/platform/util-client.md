---
title: Check the physical client environment
topic_id: core.server.util-client
kind: guide
folders:
  - server_scripts
examples:
  - core.server.util-client.example
section: Server scripts
related:
  - core.server.util-development
  - core.server.util-thread
  - core.server.util-loader
  - core.server.util-platform
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

Read `Platform.clientEnvironment` when the server loads. The logged value describes this run.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info('util-client ' + Platform.clientEnvironment)
})
```

## What it does

The headless GameTest server returned `false`. This checks the physical environment.
