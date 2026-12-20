---
title: "Handle a level loading"
topic_id: core.server.level-load
kind: guide
folders:
  - server_scripts
examples:
  - core.server.level-load.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/level-load.js`

```javascript
// Handle a level loading.
let firstLevel = null
// Pass the event filter and callback.
LevelEvents.loaded('minecraft:overworld', event => {
	console.info(
		'CORE1201 levelLoaded ' +
			event.level.dimension +
			'/' +
			(firstLevel === null ? 'first' : firstLevel.equals(event.level)) +
			' END'
	)
	firstLevel = event.level
})
```

## What it does

Filter `LevelEvents.loaded` by `minecraft:overworld`. Compare `event.level` with the saved level before repeating setup. A level event preserved the original level reference. The server event likewise returned the same server. The event and its level returned the same server. The overworld callback ran twice in the dedicated test, so avoid assuming one call per dimension.

## Issues

The callback ran twice for the same overworld on one dedicated server startup. A script that gives rewards or creates entities on every call can apply those actions twice.
