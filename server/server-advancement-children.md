---
layout: wiki
title: "Find a child advancement"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const tree = event.server.getAdvancements().tree()
  const node = tree['get(net.minecraft.resources.Identifier)']('minecraft:story/mine_stone')
  console.info('server-advancement-children ' + (node.getChildren().toArray().some(child => String(child.getId()) === 'minecraft:story/upgrade_tools')))
})
```

## What it does

The children of Stone Age include `minecraft:story/upgrade_tools`. The explicit `get` signature selects the identifier overload.
