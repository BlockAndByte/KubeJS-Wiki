---
layout: wiki
title: "Build component labels"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const icons = [TextIcons.prototypeComponent(), TextIcons.patchedComponent()]
  console.info('text-icons-components ' + (icons.map(icon => icon.getString()).join(' ')))
})
```

## What it does

Reads the plain text behind the icon components. In the order shown, the log contains `P Q`. The client may draw these characters differently using the icon font.
