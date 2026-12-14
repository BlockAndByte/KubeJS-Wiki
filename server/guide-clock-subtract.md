---
layout: wiki
title: "Subtract ticks from an instant"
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
  console.info('Subtract ticks from an instant = ' + (span.subtractFrom(origin).toEpochMilli()))
})
```

## What it does

Subtracts 40 ticks from an instant at 5,000 milliseconds. The resulting timestamp is 3,000 milliseconds.
