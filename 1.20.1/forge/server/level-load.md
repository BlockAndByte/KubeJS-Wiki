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

`kubejs/server_scripts/level-load.js`

## Syntax

`LevelEvents.loaded(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:overworld'` | Dimension whose events should reach this listener. |
| `callback` | `event => { … }` | Runs when `LevelEvents.loaded` fires. |

`firstLevel.equals(other)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `other` | `event.level` | Second value to compare. |

## Example

```javascript
// Handle a level loading.
let firstLevel = null
// The first argument selects the dimension. The function handles matching events.
LevelEvents.loaded('minecraft:overworld', event => {
	console.info(
		'levelLoaded ' +
			event.level.dimension +
			'/' +
			(firstLevel === null ? 'first' : firstLevel.equals(event.level))
	)
	firstLevel = event.level
})
```

## What it does

Filter `LevelEvents.loaded` by `minecraft:overworld`. Compare `event.level` with the saved level before repeating setup. A level event preserved the original level reference. The server event likewise returned the same server. The event and its level returned the same server. The overworld callback ran twice in the dedicated test, so avoid assuming one call per dimension.

## Issues

> The callback ran twice for the same overworld on one dedicated server startup. A script that gives rewards or creates entities on every call can apply those actions twice.
