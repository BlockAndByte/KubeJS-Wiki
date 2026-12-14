---
layout: wiki
title: "Read the loader name"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  console.info('util-platform ' + (Platform.getName()))
})
```

## What it does

The test instance returns `neoforge`.
