---
title: Read the loader name
topic_id: core.server.util-platform
kind: guide
folders:
  - server_scripts
examples:
  - core.server.util-platform.example
section: Server scripts
related:
  - core.server.util-pack-mode
  - core.server.util-thread
  - core.server.util-client
  - core.server.util-development
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

Read `Platform.name` when the server loads. The logged value describes this run.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info('util-platform ' + Platform.name)
})
```

## What it does

On NeoForge, the result is `neoforge`.
