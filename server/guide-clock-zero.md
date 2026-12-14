---
layout: wiki
title: "Use a zero-length duration"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Start the server or reopen the world and read the server log.

```javascript
ServerEvents.loaded(event => {
  var Ticks = Java.loadClass('dev.latvian.mods.kubejs.util.TickDuration')
  var span = Ticks.of(40)
  console.info('Use a zero-length duration = ' + (Ticks.ZERO.intTicks()))
})
```

## What it does

Reads the shared zero duration as an integer. The result is `0`.
