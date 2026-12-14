---
layout: wiki
title: "Add ticks to an instant"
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
  console.info('Add ticks to an instant = ' + (span.addTo(origin).toEpochMilli()))
})
```

## What it does

Adds 40 ticks to an instant at 5,000 milliseconds after the epoch. The result is 7,000 milliseconds.
