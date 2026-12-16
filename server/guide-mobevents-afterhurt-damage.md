---
layout: wiki
title: "Read the damage amount after a hit resolves"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Save this script before starting the world. Watch the server log after a pig takes damage.

```javascript
// Handle EntityEvents.afterHurt with the callback below.
EntityEvents.afterHurt('minecraft:pig', event => {
	console.info('Read the damage amount after a hit resolves = ' + event.getDamage())
})
```

## What it does

Logs the amount at this stage of the event. A separate handler had reduced the hit to 1, so this callback read `1`. This example only reads the value.
