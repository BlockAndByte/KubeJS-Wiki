---
layout: wiki
title: "Build a text notification"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const note = Notification.ofText(Text.of('Ready'))
  console.info('text-notice-message ' + (note.text().getString()))
})
```

## What it does

The text field reads `Ready`. This example inspects the data without displaying a notification.
