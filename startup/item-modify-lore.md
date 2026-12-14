---
layout: wiki
title: "Add default lore"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
ItemEvents.modification(event => {
  event.modify('minecraft:nautilus_shell', item => {
    item.setLore([Text.of('Ocean treasure')])
  })
})
```

## What it does

A nautilus shell has a first lore line reading `Ocean treasure`.
