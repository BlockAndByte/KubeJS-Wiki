---
layout: wiki
title: "Check the physical client environment"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  console.info('util-client ' + (Platform.isClientEnvironment()))
})
```

## What it does

The headless GameTest server returned `false`. This checks the physical environment.
