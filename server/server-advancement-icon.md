---
layout: wiki
title: "Get an advancement icon"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const tree = event.server.getAdvancements().tree()
  const node = tree['get(net.minecraft.resources.Identifier)']('minecraft:story/mine_stone')
  console.info('server-advancement-icon ' + (node.getDisplay().getIcon().create().id))
})
```

## What it does

The icon template creates a stack of `minecraft:wooden_pickaxe`. The explicit `get` signature selects the identifier overload.
