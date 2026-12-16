---
layout: wiki
title: "Add a left debug line"
section: Client scripts
---

**Folder** [`kubejs/client_scripts/`](index.md)

```javascript
// Handle ClientEvents.leftDebugInfo with the callback below.
ClientEvents.leftDebugInfo(event => {
	if (event.getShowDebug()) event.getLines().add('Example left')
})
```

## What it does

Adds **Example left** to the left list while the debug screen is open.
