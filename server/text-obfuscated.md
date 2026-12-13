---
layout: wiki
title: "Toggle obfuscated text"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const on = Text.of('Diamond').obfuscated()
  const off = Text.of('Diamond').obfuscated(false)
  console.info('text-obfuscated ' + (on.getStyle().isObfuscated() + ' / ' + off.getStyle().isObfuscated()))
})
```

## What it does

Calling `.obfuscated()` enables the style. Passing `false` explicitly disables it on the second label. The server log shows `true / false`.
