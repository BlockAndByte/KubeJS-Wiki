---
layout: wiki
title: "Check the fall height"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
StartupEvents.registry('block', event => {
  event.create('kubejs:block_hook_fall').fallenOn(ctx => {
    if (ctx.getFallHeight() >= 3) ctx.getEntity().addTag('fall')
  })
})
```

## What it does

Passing a fall height of four blocks to the landing callback added the `fall` tag.
