---
title: "Choose where to listen for an explosion"
topic_id: core.server.explosion-sides
kind: guide
folders:
  - startup_scripts
  - server_scripts
examples:
  - core.server.explosion-sides.example1
  - core.server.explosion-sides.example2
---

Save the following files before starting Minecraft. Restart after changing startup scripts.

## Syntax

`LevelEvents.beforeExplosion(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `LevelEvents.beforeExplosion` fires. |

The server callback increments `before` without logging it. The startup file registers a separate detector block. The side comparison used additional listeners.

## Examples

`kubejs/startup_scripts/explosion-sides.js`

```javascript
// The ID selects the registry. The function adds entries to it.
StartupEvents.registry('block', event => event.create('signal_detector', 'detector'))
```

`kubejs/server_scripts/explosion-sides.js`

```javascript
// Choose where to listen for an explosion.
let changed = 0,
	on = 0,
	off = 0,
	before = 0,
	after = 0
// Count explosions before they occur on the server.
LevelEvents.beforeExplosion(event => before++)
```

### Example with optional settings

Replace `event.create('signal_detector', 'detector')` with the following expression. Keep the rest of the chain in place.

`event.create('signal_detector', 'detector').hardness(2).resistance(6)`

- `.hardness(2)` Sets the mining hardness to 2.
- `.resistance(6)` Sets blast resistance to 6.

## What it does

A server-created explosion above the player triggered one `LevelEvents.beforeExplosion` and one `LevelEvents.afterExplosion` on the server. Neither client listener ran in the same session.
