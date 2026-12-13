---
layout: wiki
title: "Attach a command to text"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const line = Text.of('Details').clickRunCommand('/help')
  console.info('text-click-run ' + (line.getStyle().getClickEvent()))
})
```

## What it does

Attaches `RunCommand[command=/help]` to the label `Details`. The script inspects the click event on the server without sending the label to a client or triggering the action.
