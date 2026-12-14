---
layout: wiki
title: "Read the default notification duration"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const note = Notification.ofText(Text.of('Ready'))
  console.info('text-notice-duration ' + (note.duration().toMillis()))
})
```

## What it does

The default duration is 5,000 milliseconds. This example inspects the data without displaying a notification.
