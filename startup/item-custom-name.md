---
layout: wiki
title: "Compute a name from a stack"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
StartupEvents.registry('item', event => {
  event.create('kubejs:item_custom_name').name(stack => Text.of('Harvest ' + stack.getCount()))
})
```

## What it does

The callback reads the stack count. One item returns the name `Harvest 1`.
