---
title: Read the debug flag
topic_id: core.server.util-console-debug
kind: guide
folders:
  - server_scripts
examples:
  - core.server.util-console-debug.example
section: Server scripts
related:
  - core.client.log-message
  - core.server.util-console-line
  - core.server.util-console-file
  - core.server.util-console-logger
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

Read `console.debugEnabled` when the server loads. The logged value describes this run.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info('util-console-debug ' + console.debugEnabled)
})
```

## What it does

The example ran with debug logging disabled.
