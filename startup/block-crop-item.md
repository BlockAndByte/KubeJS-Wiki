---
layout: wiki
title: "Skip the crop seed item"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
StartupEvents.registry('block', event => {
  event.create('kubejs:block_crop_item', 'crop').noItem()
})
```

## What it does

No item was registered under the crop ID with the `_seeds` suffix.
