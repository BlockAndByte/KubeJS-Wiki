---
layout: wiki
title: "Set a component directly"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
ItemEvents.modification(event => {
  event.modify('minecraft:rabbit_foot', item => {
    item.set('minecraft:enchantment_glint_override', true)
  })
})
```

## What it does

New rabbit foot stacks report a glint.
