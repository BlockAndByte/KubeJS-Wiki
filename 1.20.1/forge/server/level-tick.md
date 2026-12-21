---
title: "Count level ticks"
topic_id: core.server.level-tick
kind: guide
folders:
  - server_scripts
examples:
  - core.server.level-tick.example1
---

Save this in `kubejs/server_scripts/level-tick.js`. Start the server.

## Syntax

`LevelEvents.tick(dimension, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `dimension` | `'minecraft:overworld'` | Only handle this dimension. |
| `callback` | `event => { … }` | Runs when `LevelEvents.tick` fires. |

## Example

```javascript
// Count ticks since the script loaded.
let ticks = 0

// Listen only to the Overworld and log a message on its fourth tick.
LevelEvents.tick('minecraft:overworld', event => {
	if (++ticks === 4) {
		console.info('Four overworld ticks have passed.')
	}
})
```

## What it does

The server logs `Four overworld ticks have passed.` once on the fourth Overworld tick. The dimension filter excludes ticks from the Nether and the End.
