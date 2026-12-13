---
layout: wiki
title: "Toggle bold text"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const on = Text.of('Diamond').bold()
  const off = Text.of('Diamond').bold(false)
  console.info('text-bold ' + (on.getStyle().isBold() + ' / ' + off.getStyle().isBold()))
})
```

## What it does

Calling `.bold()` enables the style. Passing `false` explicitly disables it on the second label. The server log shows `true / false`.
