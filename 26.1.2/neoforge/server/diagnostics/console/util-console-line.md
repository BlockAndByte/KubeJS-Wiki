---
title: Read the current script line
topic_id: core.server.util-console-line
kind: guide
folders:
  - server_scripts
examples:
  - core.server.util-console-line.example
section: Server scripts
related:
  - core.server.filter-diagnostic-lines
  - core.client.log-message
  - core.server.util-console-debug
  - core.server.util-console-file
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

Read `console.scriptLine` when the server loads. The logged value describes this run.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info('util-console-line ' + console.scriptLine)
})
```

## What it does

The server loaded callback returned 0 in this environment. The value did not identify the source line.
