---
layout: wiki
title: "Check the development environment"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  console.info('util-development ' + (Platform.isDevelopmentEnvironment()))
})
```

## What it does

The isolated NeoForge development server returned `true`. A launcher installation can return a different value.
