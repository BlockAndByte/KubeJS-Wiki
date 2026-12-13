---
layout: wiki
title: "Read block directions"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  console.info('block-facing ' + (Block.getFacing().get('north') + ' ' + Block.getFacing().get('up')))
})
```

## What it does

Looks up north and up in the facing map.
