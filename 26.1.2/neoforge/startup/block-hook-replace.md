---
title: Allow replacement from above
topic_id: core.startup.block-hook-replace
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-hook-replace.example
section: Startup scripts
related:
  - core.startup.block-hook-bounce
  - core.startup.block-hook-mirror
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_hook_replace with the settings below.
	event
		.create('kubejs:block_hook_replace')
		.canBeReplaced(ctx => ctx.clickedFace.name() === 'UP')
})
```

## What it does

The replacement check accepted a click on the upper face and rejected a click on the lower face.
