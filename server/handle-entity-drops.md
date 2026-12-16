---
layout: wiki
title: "Handle entity drops"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Handle EntityEvents.drops with the callback below.
EntityEvents.drops('minecraft:cow', event => {
	// Entity using the values below.
	event.entity.addTag('kubejs_cow_drops')
})
```

## What it does

Tags the cow during drop processing. The test triggers death through normal server damage.
