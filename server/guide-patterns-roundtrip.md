---
layout: wiki
title: "Convert a pattern back to a string"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Start the server or reopen the world and read the server log.

```javascript
ServerEvents.loaded(event => {
  var Rx = Java.loadClass('dev.latvian.mods.kubejs.util.RegExpKJS')
  var Reader = Java.loadClass('com.mojang.brigadier.StringReader')
  var reader = new Reader('/apple/i')
  console.info('Convert a pattern back to a string = ' + (Rx.toRegExpString(Rx.tryRead(reader).getOrThrow())))
})
```

## What it does

The result `/apple/i` preserves the case-insensitive flag.
