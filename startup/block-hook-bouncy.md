---
layout: wiki
title: "Set block bounciness"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('block', event => {
	// Register kubejs:block_hook_bouncy with the settings below.
	event.create('kubejs:block_hook_bouncy').bounciness(0.6)
})
```

## What it does

A vertical velocity of −1 became approximately 0.6 after the landing callback.
