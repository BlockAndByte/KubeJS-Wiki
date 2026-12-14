---
layout: wiki
title: "Measure ticks between instants"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Start the server or reopen the world and read the server log.

```javascript
ServerEvents.loaded(event => {
  var Ticks = Java.loadClass('dev.latvian.mods.kubejs.util.TickDuration')
  var span = Ticks.of(40)
  var unit = span.getUnits().get(0)
  var Instant = Java.loadClass('java.time.Instant')
  var origin = Instant.ofEpochMilli(5000)
  console.info('Measure ticks between instants = ' + (unit.between(origin, Instant.ofEpochMilli(6000))))
})
```

## What it does

There are 20 ticks between timestamps at 5,000 and 6,000 milliseconds.
