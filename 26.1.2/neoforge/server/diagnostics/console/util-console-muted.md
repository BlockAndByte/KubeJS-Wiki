---
title: Check whether the console is muted
topic_id: core.server.util-console-muted
kind: guide
folders:
  - server_scripts
examples:
  - core.server.util-console-muted.example
section: Server scripts
related:
  - core.server.util-console-debug-output
  - core.server.filter-diagnostic-lines
  - core.client.log-message
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

Read `console.muted` when the server loads. The logged value describes this run.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info('util-console-muted ' + console.muted)
})
```

## What it does

An unmuted console logs `false`.
