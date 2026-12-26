---
title: Check whether debug lines will print
topic_id: core.server.util-console-debug-output
kind: guide
folders:
  - server_scripts
examples:
  - core.server.util-console-debug-output.example
section: Server scripts
related:
  - core.server.util-console-muted
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`console.shouldPrintDebug()`

Read `console.shouldPrintDebug()` when the server loads. The logged value describes this run.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info('util-console-debug-output ' + console.shouldPrintDebug())
})
```

## What it does

The logger reported that debug messages would be suppressed.
