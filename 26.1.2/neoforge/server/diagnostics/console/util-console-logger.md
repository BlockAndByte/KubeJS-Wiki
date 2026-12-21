---
title: Read the logger name
topic_id: core.server.util-console-logger
kind: guide
folders:
  - server_scripts
examples:
  - core.server.util-console-logger.example
section: Server scripts
related:
  - core.server.util-console-debug
  - core.server.util-console-file
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

Read `console.logger.name` when the server loads. The logged value describes this run.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info('util-console-logger ' + console.logger.name)
})
```

## What it does

Logs the server logger name `KubeJS Server`.
