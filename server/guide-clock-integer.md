---
layout: wiki
title: "Read an integer tick count"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Start the server or reopen the world and read the server log.

```javascript
ServerEvents.loaded(event => {
  var Ticks = Java.loadClass('dev.latvian.mods.kubejs.util.TickDuration')
  var span = Ticks.of(40)
  console.info('Read an integer tick count = ' + (span.intTicks()))
})
```

## What it does

The integer getter returns `40` for a duration of 40 ticks.
