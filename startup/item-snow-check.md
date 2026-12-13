---
layout: wiki
title: "Check the stack for powder snow"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
StartupEvents.registry('item', event => {
  event.create('kubejs:item_snow_check').canWalkOnPowderedSnow((stack, entity) => stack.getCount() === 1)
})
```

## What it does

The callback checks the stack count. A one-item stack passed the powder snow check.
