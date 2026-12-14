---
layout: wiki
title: "Select an icon from a boolean"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const icons = [TextIcons.yes(true), TextIcons.yes(false)]
  console.info('text-icons-boolean ' + (icons.map(icon => icon.getString()).join(' ')))
})
```

## What it does

Reads the plain text behind the icon components. In the order shown, the log contains `Y X`. The client may draw these characters differently using the icon font.
