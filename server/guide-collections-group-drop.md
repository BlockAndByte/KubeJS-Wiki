---
layout: wiki
title: "Select item entities from a list"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Start the server or reopen the world and read the server log. The sample entities stay outside the world. The sample entities stay outside the world.

```javascript
ServerEvents.loaded(event => {
  var point = event.server.overworld().getBlock(0, 0, 0)
  var chicken = point.createEntity('minecraft:chicken')
  var cow = point.createEntity('minecraft:cow')
  var List = Java.loadClass('dev.latvian.mods.kubejs.player.EntityArrayList')
  var group = new List(2)
  group.add(chicken)
  group.add(cow)
  group.add(point.createEntity('minecraft:item'))
  console.info('Select item entities from a list (group drop) = ' + (group.filterItems().size()))
})

ServerEvents.loaded(event => {
  var point = event.server.overworld().getBlock(0, 0, 0)
  var chicken = point.createEntity('minecraft:chicken')
  var cow = point.createEntity('minecraft:cow')
  var List = Java.loadClass('dev.latvian.mods.kubejs.player.EntityArrayList')
  var group = new List(2)
  group.add(chicken)
  group.add(cow)
  console.info('Select item entities from a list (group items) = ' + (group.filterItems().size()))
})
```

## What it does

The first group includes one dropped item entity. The group with just the cow and chicken returns zero item entities.
