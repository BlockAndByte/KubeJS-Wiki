---
layout: wiki
title: "Read an advancement parent"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const tree = event.server.getAdvancements().tree()
  const node = tree['get(net.minecraft.resources.Identifier)']('minecraft:story/mine_stone')
  console.info('server-advancement-parent ' + (node.getParent().getId()))
})
```

## What it does

The parent of Stone Age is `minecraft:story/root`. The explicit `get` signature selects the identifier overload.
