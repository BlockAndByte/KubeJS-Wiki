---
layout: wiki
title: "Read the debug flag"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  console.info('util-console-debug ' + (console.getDebugEnabled()))
})
```

## What it does

The test environment had debug logging disabled.
