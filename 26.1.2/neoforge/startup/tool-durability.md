---
title: Set tool tier durability
topic_id: core.startup.tool-durability
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.tool-durability.example
section: Startup scripts
related:
  - core.startup.tool-enchantability
  - core.startup.tool-mining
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
