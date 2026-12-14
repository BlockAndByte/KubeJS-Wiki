---
layout: wiki
title: "Select players from an entity list"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Start the server or reopen the world and read the server log. The sample entities stay outside the world.

```javascript
ServerEvents.loaded(event => {
  var point = event.server.overworld().getBlock(0, 0, 0)
  var chicken = point.createEntity('minecraft:chicken')
  var cow = point.createEntity('minecraft:cow')
  var List = Java.loadClass('dev.latvian.mods.kubejs.player.EntityArrayList')
  var group = new List(2)
  group.add(chicken)
  group.add(cow)
  console.info('Select players from an entity list = ' + (group.filterPlayers().size()))
})
```

## What it does

Neither the chicken nor the cow is a player, so the filtered size is zero.
