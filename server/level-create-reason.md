---
layout: wiki
title: "Create an entity with a spawn reason"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Right-click a bricks with your main hand. Read the result in the server log.

```javascript
BlockEvents.rightClicked('minecraft:bricks', event => {
  if (event.getHand().name() !== 'MAIN_HAND') return
  const player = event.player
  const mob = event.getLevel().createEntity('minecraft:chicken', 'command')
  console.info('level-create-reason ' + (mob.getType() + ' / ' + mob.isAddedToLevel()))
})
```

## What it does

Creates a chicken using the command spawn reason. The entity reports `false` for `isAddedToLevel()` until it is spawned.
