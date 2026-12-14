---
layout: wiki
title: "Check notification text shadow"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const note = Notification.ofText(Text.of('Ready'))
  console.info('text-notice-shadow ' + (note.textShadow()))
})
```

## What it does

The text shadow flag defaults to `false`. This example inspects the data without displaying a notification.
