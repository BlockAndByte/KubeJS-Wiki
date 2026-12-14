---
layout: wiki
title: "Filter entities by distance"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Start the server or reopen the world and read the server log. The sample entities stay outside the world. The sample entities stay outside the world. The sample entities stay outside the world.

```javascript
ServerEvents.loaded(event => {
  var point = event.server.overworld().getBlock(0, 0, 0)
  var chicken = point.createEntity('minecraft:chicken')
  var cow = point.createEntity('minecraft:cow')
  var List = Java.loadClass('dev.latvian.mods.kubejs.player.EntityArrayList')
  var group = new List(2)
  group.add(chicken)
  group.add(cow)
  console.info('Filter entities by distance (group distant) = ' + (group.filterDistance(20, 20, 20, 2).size()))
})

ServerEvents.loaded(event => {
  var point = event.server.overworld().getBlock(0, 0, 0)
  var chicken = point.createEntity('minecraft:chicken')
  var cow = point.createEntity('minecraft:cow')
  var List = Java.loadClass('dev.latvian.mods.kubejs.player.EntityArrayList')
  var group = new List(2)
  group.add(chicken)
  group.add(cow)
  console.info('Filter entities by distance (group near) = ' + (group.filterDistance(BlockPos.ZERO, 2).size()))
})

ServerEvents.loaded(event => {
  var point = event.server.overworld().getBlock(0, 0, 0)
  var chicken = point.createEntity('minecraft:chicken')
  var cow = point.createEntity('minecraft:cow')
  var List = Java.loadClass('dev.latvian.mods.kubejs.player.EntityArrayList')
  var group = new List(2)
  group.add(chicken)
  group.add(cow)
  cow.setPos(8, 0, 0)
  console.info('Filter entities by distance (group radius) = ' + (group.filterDistance(0, 0, 0, 2).size()))
})
```

## What it does

The distant search finds zero entities. Searching near the origin finds both. Moving the cow eight blocks away leaves one nearby entity.
