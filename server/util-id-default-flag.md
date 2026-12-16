---
layout: wiki
title: "Choose a default namespace with a flag"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info('util-id-default-flag ' + (ID.of('garden', true) + ' / ' + ID.of('garden', false)))
})
```

## What it does

With `true` the default namespace is `kubejs`. With `false` it is `minecraft`.
