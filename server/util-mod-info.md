---
layout: wiki
title: "Look up mod information"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  console.info('util-mod-info ' + (Platform.getInfo('kubejs').name))
})
```

## What it does

The `name` property of the KubeJS entry reads `KubeJS`.
