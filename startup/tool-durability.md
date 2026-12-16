---
layout: wiki
title: "Set tool tier durability"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('item', event => {
	// Register kubejs:tool_durability with the settings below.
	event.create('kubejs:tool_durability', 'hoe').modifyTier(tier => tier.setUses(321))
})
```

## What it does

The registered hoe has a maximum damage value of 321.
