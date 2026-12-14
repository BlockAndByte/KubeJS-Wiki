---
layout: wiki
title: "Allow replacement from above"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
StartupEvents.registry('block', event => {
  event.create('kubejs:block_hook_replace').canBeReplaced(ctx => ctx.getClickedFace().name() === 'UP')
})
```

## What it does

The replacement check accepted a click on the upper face and rejected a click on the lower face.
