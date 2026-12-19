---
title: "Set a falling block's dust color"
topic_id: core.startup.dust-color
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.dust-color.example1
---

Save this in `kubejs/startup_scripts/dust-color.js`. Restart the server.

```javascript
// Register blocks in the block registry.
StartupEvents.registry('block',event=>{
	// Pass the block ID and falling type, then select red dust.
	event.create('powder','falling').dustColor(0xff0000)
})
```

## What it does

The block returned red as its dust color. The check read the color value directly.
