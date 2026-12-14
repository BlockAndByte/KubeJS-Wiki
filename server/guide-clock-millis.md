---
layout: wiki
title: "Convert one tick to milliseconds"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Start the server or reopen the world and read the server log.

```javascript
ServerEvents.loaded(event => {
  var Ticks = Java.loadClass('dev.latvian.mods.kubejs.util.TickDuration')
  var span = Ticks.of(40)
  var unit = span.getUnits().get(0)
  console.info('Convert one tick to milliseconds = ' + (unit.getDuration().toMillis()))
})
```

## What it does

The tick unit’s nominal duration is 50 milliseconds.
