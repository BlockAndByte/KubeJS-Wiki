---
title: Set tool enchantability
topic_id: core.startup.tool-enchantability
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.tool-enchantability.example
section: Startup scripts
related:
  - core.startup.tool-repair
  - core.startup.tool-drops
  - core.startup.tool-mining
  - core.startup.tool-durability
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Target the item registry and use the callback to register entries.
StartupEvents.registry('item', event => {
	// Register kubejs:tool_enchantability with the settings below.
	event
		// ID, builder type.
		.create('kubejs:tool_enchantability', 'hoe')
		.modifyTier(tier => tier.setEnchantmentValue(19))
})
```

## What it does

The hoe’s enchantable component reports a value of 19.
