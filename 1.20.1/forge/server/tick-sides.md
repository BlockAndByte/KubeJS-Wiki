---
title: "Choose between player and level ticks"
topic_id: core.server.tick-sides
kind: guide
folders:
  - server_scripts
examples:
  - core.server.tick-sides.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/tick-sides.js`

## Syntax

`LevelEvents.tick(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `LevelEvents.tick` fires. |

## Example

```javascript
// Choose between player and level ticks.
let levels = 0,
	players = 0,
	spawns = 0,
	changed = 0,
	drops = 0,
	touches = 0,
	picks = 0
// Observe level ticks alongside player ticks.
LevelEvents.tick(event => levels++)
```

## What it does

`PlayerEvents.tick` reached both server and client listeners. `LevelEvents.tick` reached the server listener only in the same integrated session. Use `ClientEvents.tick` to run work on the client each tick.
