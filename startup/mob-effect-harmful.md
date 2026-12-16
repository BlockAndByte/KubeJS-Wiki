---
layout: wiki
title: "Register a harmful effect"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('mob_effect', event => {
	// Register kubejs:mob_effect_harmful with the settings below.
	event.create('kubejs:mob_effect_harmful').harmful()
})
```

## What it does

Sets the registered effect category to `HARMFUL`.
