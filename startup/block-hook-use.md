---
layout: wiki
title: "Handle a custom block right-click"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('block', event => {
	// Register kubejs:block_hook_use with the settings below.
	event.create('kubejs:block_hook_use').rightClick(ctx => ctx.getEntity().addTag('use'))
})
```

## What it does

Using a stone item on the block with the main hand added the `use` tag to the player.
