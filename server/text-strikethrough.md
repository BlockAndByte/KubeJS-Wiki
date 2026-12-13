---
layout: wiki
title: "Toggle strikethrough text"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const on = Text.of('Diamond').strikethrough()
  const off = Text.of('Diamond').strikethrough(false)
  console.info('text-strikethrough ' + (on.getStyle().isStrikethrough() + ' / ' + off.getStyle().isStrikethrough()))
})
```

## What it does

Calling `.strikethrough()` enables the style. Passing `false` explicitly disables it on the second label. The server log shows `true / false`.
