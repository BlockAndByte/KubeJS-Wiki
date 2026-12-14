---
layout: wiki
title: "Read optional notification colors"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const note = Notification.ofText(Text.of('Ready'))
  console.info('text-notice-colors ' + (note.outlineColor().isPresent() + ' / ' + note.borderColor().isPresent() + ' / ' + note.backgroundColor().isPresent()))
})
```

## What it does

Outline, border and background colors are all unspecified by default. This example inspects the data without displaying a notification.
