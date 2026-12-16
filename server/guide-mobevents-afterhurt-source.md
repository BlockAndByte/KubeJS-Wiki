---
layout: wiki
title: "Read the damage type after damage"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Save this script before starting the world. Watch the server log after a pig takes damage.

```javascript
// Handle EntityEvents.afterHurt with the callback below.
EntityEvents.afterHurt('minecraft:pig', event => {
	console.info('Read the damage type after damage = ' + event.getSource().getType())
})
```

## What it does

The source reported `generic` for generic damage. Other sources can return different type IDs.
