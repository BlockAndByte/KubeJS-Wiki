---
layout: wiki
title: "Handle entity damage"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Handle EntityEvents.afterHurt with the callback below.
EntityEvents.afterHurt('minecraft:pig', event => {
	// Entity using the values below.
	event.entity.addTag('kubejs_pig_hurt')
})
```

## What it does

Tags a pig after the damage event runs.
