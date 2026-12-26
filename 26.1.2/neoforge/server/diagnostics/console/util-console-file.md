---
title: Read the file logging flag
topic_id: core.server.util-console-file
kind: guide
folders:
  - server_scripts
examples:
  - core.server.util-console-file.example
section: Server scripts
related:
  - core.server.util-console-line
  - core.server.util-console-debug
  - core.server.util-console-logger
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`console.getWriteToFile()`

Read `console.getWriteToFile()` when the server loads. The logged value describes this run.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info('util-console-file ' + console.getWriteToFile())
})
```

## What it does

The file logging flag was enabled on the test server.
