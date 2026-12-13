---
layout: wiki
title: "Create a named player head"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const head = Item.playerHead('Steve')
  console.info('stack-head ' + (head.id + ' / ' + head.toItemString()))
})
```

## What it does

Creates a player head whose profile stores the name `Steve`. The script logs the stack without giving it to a player.
