---
layout: wiki
title: "Toggle italic text"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const on = Text.of('Diamond').italic()
  const off = Text.of('Diamond').italic(false)
  console.info('text-italic ' + (on.getStyle().isItalic() + ' / ' + off.getStyle().isItalic()))
})
```

## What it does

Calling `.italic()` enables the style. Passing `false` explicitly disables it on the second label. The server log shows `true / false`.
