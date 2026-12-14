---
layout: wiki
title: "Read the level script side"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  console.info('level-runtime-side ' + (event.server.overworld().getSide().name()))
})
```

## What it does

The Overworld reports the `SERVER` script side in this callback.
