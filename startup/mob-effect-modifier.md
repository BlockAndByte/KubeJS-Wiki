---
layout: wiki
title: "Add an effect attribute modifier"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('mob_effect', event => {
	// Register kubejs:mob_effect_modifier with the settings below.
	event
		.create('kubejs:mob_effect_modifier')
		.modifyAttribute('minecraft:max_health', 'kubejs:extra_health', 4, 'add_value')
})
```

## What it does

Applying the effect’s attribute modifiers at amplifier 0 increased a test chicken’s maximum health by 4.
