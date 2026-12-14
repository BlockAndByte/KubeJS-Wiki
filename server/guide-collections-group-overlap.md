---
layout: wiki
title: "Combine entity list predicates"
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
  console.info('Combine entity list predicates = ' + (group.filterList([e => true, e => e == chicken]).size()))
})
```

## What it does

A chicken and a cow produce three entries because the chicken matches both predicates. Each matching predicate can add another entry.

| Predicates | Entries |
| --- | --- |
| Chicken and cow separately | `2` |
| No predicates | `2` |
| Chicken and always false | `1` |
| All entities and chicken | `3` |
| Two always false | `0` |
