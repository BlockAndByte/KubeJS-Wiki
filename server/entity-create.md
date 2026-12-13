---
layout: wiki
title: "Create entities from the level"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Right-click an oak log with your main hand. The example uses an unspawned entity. Read the result in the server log.

```javascript
BlockEvents.rightClicked('minecraft:oak_log', event => {
  if (event.getHand().name() !== 'MAIN_HAND') return
  const block = event.getBlock()
  const level = block.getLevel()
  const a = level.createEntity('minecraft:chicken')
  const b = level.createEntity('minecraft:cow', 'command')
  console.info('entity-create ' + (a.type + ' / ' + b.type))
})
```

## What it does

Creates a chicken with the default form and a cow with the command spawn reason. Both type IDs were available without spawning either entity.
