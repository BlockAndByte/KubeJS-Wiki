---
layout: wiki
title: "Build a titled notification"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const note = Notification.ofTitle(Text.of('Garden'), Text.of('Ready'))
  console.info('text-notice-title ' + (note.text().getString().split('\n').join(' / ')))
})
```

## What it does

The title and body are separated by a newline. The example prints them as `Garden / Ready`. This example inspects the data without displaying a notification.
