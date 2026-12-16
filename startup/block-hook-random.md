---
layout: wiki
title: "Run a random tick callback"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('block', event => {
	// Register kubejs:block_hook_random with the settings below.
	event.create('kubejs:block_hook_random').randomTick(ctx => ctx.block.set('minecraft:stone'))
})
```

## What it does

The random tick callback replaced the test block with vanilla stone when invoked.
