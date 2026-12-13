---
layout: wiki
title: "Set a clipboard action"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const line = Text.of('Details').clickCopy('Diamond')
  console.info('text-click-copy ' + (line.getStyle().getClickEvent()))
})
```

## What it does

Attaches `CopyToClipboard[value=Diamond]` to the label `Details`. The script inspects the click event on the server without sending the label to a client or triggering the action.
