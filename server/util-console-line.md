---
layout: wiki
title: "Read the current script line"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info('util-console-line ' + console.getScriptLine())
})
```

## What it does

The server loaded callback returned 0 in this environment. The value did not identify the source line.
