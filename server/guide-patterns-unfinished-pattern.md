---
layout: wiki
title: "Read a pattern with a missing delimiter"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Start the server or reopen the world and read the server log.

```javascript
ServerEvents.loaded(event => {
  var Rx = Java.loadClass('dev.latvian.mods.kubejs.util.RegExpKJS')
  var Reader = Java.loadClass('com.mojang.brigadier.StringReader')
  var reader = new Reader('/apple')
  console.info('Read a pattern with a missing delimiter (unfinished pattern) = ' + (Rx.tryRead(reader).getOrThrow().pattern()))
})

ServerEvents.loaded(event => {
  var Rx = Java.loadClass('dev.latvian.mods.kubejs.util.RegExpKJS')
  var Reader = Java.loadClass('com.mojang.brigadier.StringReader')
  var reader = new Reader('/apple')
  console.info('Read a pattern with a missing delimiter (unfinished match) = ' + (Rx.tryRead(reader).getOrThrow().matcher('apple').matches()))
})
```

## What it does

The reader returned the pattern `apple` and matched the string `apple`. Parsing successfully does not guarantee that a closing slash was present.
