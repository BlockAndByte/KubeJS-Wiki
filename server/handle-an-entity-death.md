---
layout: wiki
title: "Handle an entity death"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Handle EntityEvents.death with the callback below.
EntityEvents.death('minecraft:cow', event => {
	// Entity using the values below.
	event.entity.addTag('kubejs_cow_died')
})
```

## What it does

Tags the cow when its death event runs. The pig remains unaffected.
