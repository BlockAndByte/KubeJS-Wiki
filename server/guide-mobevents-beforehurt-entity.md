---
layout: wiki
title: "Read the entity type before damage"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Save this script before starting the world. Watch the server log when a pig takes damage.

```javascript
// Handle EntityEvents.beforeHurt with the callback below.
EntityEvents.beforeHurt('minecraft:pig', event => {
	console.info('Read the entity type before damage = ' + event.getEntity().getType().toString())
})
```

## What it does

The event is filtered to a pig. The log prints `minecraft:pig`.
