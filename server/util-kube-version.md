---
layout: wiki
title: "Read the KubeJS build version"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  console.info('util-kube-version ' + (Platform.getModVersion()))
})
```

## What it does

Reports the KubeJS version `26.1.2-8.0.8` in the test instance.
