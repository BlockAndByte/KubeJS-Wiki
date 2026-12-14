---
layout: wiki
title: "Read the file logging flag"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  console.info('util-console-file ' + (console.getWriteToFile()))
})
```

## What it does

The file logging flag was enabled on the test server.
