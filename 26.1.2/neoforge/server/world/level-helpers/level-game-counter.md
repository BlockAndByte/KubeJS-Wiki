---
title: Read level game time
topic_id: core.server.level-game-counter
kind: guide
folders:
  - server_scripts
examples:
  - core.server.level-game-counter.example
section: Server scripts
related:
  - core.server.level-players
  - core.server.read-level-game-rules
  - core.server.level-runtime-side
  - core.server.level-time-check
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

Compare `level.time` with `level.levelData.gameTime` to read the game counter.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Choose the overworld.
	const level = event.server.overworld()
	console.info('level-game-counter ' + (level.time === level.levelData.gameTime))
})
```

## What it does

The level’s `time` property agrees with the game counter stored in the level data.
