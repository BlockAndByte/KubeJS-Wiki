---
layout: wiki
title: "Read the entity type after damage"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Save this script before starting the world. Watch the server log after a pig takes damage.

```javascript
// Handle EntityEvents.afterHurt with the callback below.
EntityEvents.afterHurt('minecraft:pig', event => {
	console.info('Read the entity type after damage = ' + event.getEntity().getType().toString())
})
```

## What it does

The event is filtered to a pig. The log prints `minecraft:pig`.
