---
title: "Create a common configuration"
topic_id: addon.configjs.common
kind: guide
addon_id: configjs
section: Addons
folders:
  - startup_scripts
examples:
  - addon.configjs.common.example1
---

Requires [ConfigJS 1.0.3](https://modrinth.com/mod/configjs/version/YdXVW2FK).

`kubejs/startup_scripts/configjs_common.js`

## What it does

The generated config/Harvest.toml contains a crops section with a bonus of 3 and enabled set to true. The mode setting sits outside that section. The server read all three defaults back with get().

```javascript
// Write a common Forge configuration file.
ConfigsEvent.common(event => {
	event.setName('Harvest')
	event.push('crops')
	event.comment('Maximum bonus drops per harvest')
	// Set the key, default value, lower bound and upper bound.
	global.harvestBonus = event.intValue('bonus', 3, 0, 10)
	// Name the setting and enable it by default.
	global.harvestEnabled = event.booleanValue('enabled', true)
	event.pop()
	// Name the choice, select its default and list the allowed values.
	global.harvestMode = event.enumValue('mode', 'basic', ['basic', 'advanced'])
})
```
