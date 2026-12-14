---
layout: wiki
title: "Detect stepping on a block"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
StartupEvents.registry('block', event => {
  event.create('kubejs:block_hook_stepped').steppedOn(ctx => ctx.getEntity().addTag('stepped'))
})
```

## What it does

Stepping on the block added the tag `stepped` to the test player.
