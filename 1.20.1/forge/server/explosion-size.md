---
title: "Change an explosion radius"
topic_id: core.server.explosion-size
kind: guide
folders:
  - server_scripts
examples:
  - core.server.explosion-size.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/explosion-size.js`

```javascript
// Change an explosion radius.
let pig, near, mode
LevelEvents.beforeExplosion(event => {
	if (!mode) return
	event.size = 4
	console.info('CORE1201 size ' + mode + '/' + event.size + ' END')
})
```

## What it does

Assigning `event.size = 4` changed the reported radius from the requested 1 to 4 before the explosion.
