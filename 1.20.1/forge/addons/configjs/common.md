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

## Syntax

`event.push(section)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `section` | `'crops'` | Configuration section that subsequent entries belong to. |

`event.pop()`

`event.intValue(key, defaultValue, min, max)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `key` | `'bonus'` | Key to look up or store. |
| `defaultValue` | `3` | Starting value before any changes. |
| `min` | `0` | Lower bound of the range. |
| `max` | `10` | Upper bound of the range. |

Use `event.push(section)` and `event.pop()` to group settings. `event.intValue(key, defaultValue, min, max)` defines the bounded bonus. The mode is declared after the section closes.

## Example

```javascript
// Write a common Forge configuration file.
ConfigsEvent.common(event => {
	// Name the configuration file.
	event.setName('Harvest')
	// Open the crops section.
	event.push('crops')
	// Describe the following bonus setting.
	event.comment('Maximum bonus drops per harvest')
	// Set the key, default value, lower bound and upper bound.
	global.harvestBonus = event.intValue('bonus', 3, 0, 10)
	// Name the setting and enable it by default.
	global.harvestEnabled = event.booleanValue('enabled', true)
	// Close the crops section before defining the mode.
	event.pop()
	// Name the choice, select its default and list the allowed values.
	global.harvestMode = event.enumValue('mode', 'basic', ['basic', 'advanced'])
})
```

## What it does

The generated config/Harvest.toml contains a crops section with a bonus of 3 and enabled set to true. The mode setting sits outside that section. The server read all three defaults back with get().
