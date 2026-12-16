---
layout: wiki
title: "Read the level script side"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info('level-runtime-side ' + event.server.overworld().getSide().name())
})
```

## What it does

The Overworld reports the `SERVER` script side in this callback.
