---
layout: wiki
title: "Toggle underlined text"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const on = Text.of('Diamond').underlined()
  const off = Text.of('Diamond').underlined(false)
  console.info('text-underlined ' + (on.getStyle().isUnderlined() + ' / ' + off.getStyle().isUnderlined()))
})
```

## What it does

Calling `.underlined()` enables the style. Passing `false` explicitly disables it on the second label. The server log shows `true / false`.
