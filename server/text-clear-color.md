---
layout: wiki
title: "Clear a text color"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  console.info('text-clear-color ' + (Text.of('Item').gold().noColor().getStyle().getColor() == null))
})
```

## What it does

Applies gold and then removes the explicit color. The style has no color after `noColor()`.
