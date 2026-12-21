---
title: Read the pack mode
topic_id: core.server.util-pack-mode
kind: guide
folders:
  - server_scripts
examples:
  - core.server.util-pack-mode.example
section: Server scripts
related:
  - core.server.util-platform
  - core.server.util-thread
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

Read `(Platform.packMode === '')` when the server loads. The logged value describes this run.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info('util-pack-mode ' + (Platform.packMode === ''))
})
```

## What it does

Checks for an empty pack mode. This install returned an empty string.
