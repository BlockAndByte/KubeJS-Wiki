---
title: "Use translucent block defaults"
topic_id: core.startup.translucent-block
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.translucent-block.example1
---

Save this in `kubejs/startup_scripts/translucent-block.js`. Restart the server.

```javascript
// Select the block registry and provide the callback.
StartupEvents.registry('block', event => {
	// Register the crystal with translucent defaults.
	event.create('crystal').defaultTranslucent()
})
```

## What it does

The crystal did not suffocate, block sight or conduct redstone. Its surface also rejected zombie spawning. These checks cover block behavior only.
