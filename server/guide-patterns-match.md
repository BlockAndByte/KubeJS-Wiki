---
layout: wiki
title: "Match a string without regard to case"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Start the server or reopen the world and read the server log.

```javascript
ServerEvents.loaded(event => {
  var Rx = Java.loadClass('dev.latvian.mods.kubejs.util.RegExpKJS')
  var Reader = Java.loadClass('com.mojang.brigadier.StringReader')
  var reader = new Reader('/apple/i')
  console.info('Match a string without regard to case = ' + (Rx.tryRead(reader).getOrThrow().matcher('APPLE').matches()))
})
```

## What it does

The case-insensitive expression matches the full uppercase string `APPLE`.
