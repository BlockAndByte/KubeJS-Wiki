---
layout: wiki
title: "Advance an instant by a tick count"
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
  console.info('Advance an instant by a tick count = ' + (unit.addTo(origin, 10).toEpochMilli()))
})
```

## What it does

Advancing by ten ticks adds 500 milliseconds. The final timestamp is 5,500 milliseconds.
