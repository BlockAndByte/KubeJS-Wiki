---
layout: wiki
title: "Create a file click event"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const line = Text.of('Details').clickOpenFile('latest.log')
  console.info('text-click-file ' + (line.getStyle().getClickEvent()))
})
```

## What it does

Attaches `OpenFile[path=latest.log]` to the label `Details`. The script inspects the click event on the server without sending the label to a client or triggering the action.
