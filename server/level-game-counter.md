---
layout: wiki
title: "Read level game time"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const level = event.server.overworld()
  console.info('level-game-counter ' + (level.getTime() === level.getLevelData().getGameTime()))
})
```

## What it does

The level’s `getTime()` agrees with the game counter stored in the level data.
