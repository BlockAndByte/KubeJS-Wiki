---
layout: wiki
title: "Add a right debug line"
section: Client scripts
---

**Folder** [`kubejs/client_scripts/`](index.md)

```javascript
ClientEvents.rightDebugInfo(event => {
  if (event.getShowDebug()) event.getLines().add('Example right')
})
```

## What it does

Adds **Example right** to the right list while the debug screen is open.
