---
title: Read the current thread name
topic_id: core.server.util-thread
kind: guide
folders:
  - server_scripts
examples:
  - core.server.util-thread.example
section: Server scripts
related:
  - core.server.util-client
  - core.server.util-platform
  - core.server.util-development
  - core.server.util-pack-mode
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

Read `Platform.currentThreadName` when the server loads. The logged value describes this run.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info('util-thread ' + Platform.currentThreadName)
})
```

## What it does

The server logged `Server thread` for this event.
