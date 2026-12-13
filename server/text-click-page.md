---
layout: wiki
title: "Link to a book page"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const line = Text.of('Details').clickChangePage('2')
  console.info('text-click-page ' + (line.getStyle().getClickEvent()))
})
```

## What it does

Attaches `ChangePage[page=2]` to the label `Details`. The script inspects the click event on the server without sending the label to a client or triggering the action.
