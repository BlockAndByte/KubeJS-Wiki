---
layout: wiki
title: "Read a duration in ticks"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Start the server or reopen the world and read the server log.

```javascript
ServerEvents.loaded(event => {
  var Ticks = Java.loadClass('dev.latvian.mods.kubejs.util.TickDuration')
  var span = Ticks.of(40)
  console.info('Read a duration in ticks = ' + (span.ticks()))
})
```

## What it does

Converts a duration created with `TickDuration.of(40)` back to its tick count of 40.
