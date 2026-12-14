---
layout: wiki
title: "Detect an entity inside a block"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
StartupEvents.registry('block', event => {
  event.create('kubejs:block_hook_inside').noCollision().entityInside(ctx => ctx.getEntity().addTag('inside'))
})
```

## What it does

The inside callback added `inside` to the test player. The block has no collision.
