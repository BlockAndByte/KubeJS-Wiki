---
layout: wiki
title: "Suggest a command"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const line = Text.of('Details').clickSuggestCommand('/help')
  console.info('text-click-suggest ' + (line.getStyle().getClickEvent()))
})
```

## What it does

Attaches `SuggestCommand[command=/help]` to the label `Details`. The script inspects the click event on the server without sending the label to a client or triggering the action.
