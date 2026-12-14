---
layout: wiki
title: "Build arithmetic labels"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const icons = [TextIcons.plus(), TextIcons.minus(), TextIcons.tilde()]
  console.info('text-icons-arithmetic ' + (icons.map(icon => icon.getString()).join(' ')))
})
```

## What it does

Reads the plain text behind the icon components. In the order shown, the log contains `+ - ~`. The client may draw these characters differently using the icon font.
