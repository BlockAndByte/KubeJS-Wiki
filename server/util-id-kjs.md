---
layout: wiki
title: "Create a KubeJS identifier"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  console.info('util-id-kjs ' + (ID.kjs('garden')))
})
```

## What it does

Builds the identifier `kubejs:garden`.
