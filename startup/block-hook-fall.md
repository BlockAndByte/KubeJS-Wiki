---
layout: wiki
title: "Check the fall height"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('block', event => {
	// Register kubejs:block_hook_fall with the settings below.
	event.create('kubejs:block_hook_fall').fallenOn(ctx => {
		if (ctx.getFallHeight() >= 3) ctx.getEntity().addTag('fall')
	})
})
```

## What it does

Passing a fall height of four blocks to the landing callback added the `fall` tag.
