---
title: Add an effect attribute modifier
topic_id: core.startup.mob-effect-modifier
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.mob-effect-modifier.example
section: Startup scripts
related:
  - core.startup.potion-explicit
  - core.startup.potion-basic
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Target the mob_effect registry and use the callback to register entries.
StartupEvents.registry('mob_effect', event => {
	// Register kubejs:mob_effect_modifier with the settings below.
	event
		.create('kubejs:mob_effect_modifier')
		// Attribute, ID, amount, operation.
		.modifyAttribute('minecraft:max_health', 'kubejs:extra_health', 4, 'add_value')
})
```

## What it does

Applying the effect’s attribute modifiers at amplifier 0 increased a test chicken’s maximum health by 4.
