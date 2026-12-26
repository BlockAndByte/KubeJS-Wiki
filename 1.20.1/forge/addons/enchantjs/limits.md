---
title: "Set enchantment limits"
topic_id: addon.enchantjs.limits
kind: guide
addon_id: enchantjs
section: Addons
folders:
  - startup_scripts
examples:
  - addon.enchantjs.limits.example1
---

Requires [EnchantJS 2001-1.0.0](https://www.curseforge.com/minecraft/mc-mods/enchantjs/files/6508390).

`kubejs/startup_scripts/enchantjs_limits.js`

## Syntax

`event.modify(enchantmentId, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `enchantmentId` | `'minecraft:efficiency'` | Enchantment whose properties will change. |
| `callback` | `enchantment => { … }` | Receives the selected entry so its properties can be changed. |

Use `event.modify(enchantmentId, callback)` to set `realMinLevel` and `realMaxLevel` for Efficiency. This check reads the bounds without testing enchanting table offers.

## Example

```javascript
// Adjust enchantment limits during startup.
EnchantJSEvent.modification(event => {
	// Select Efficiency and change the level range in the callback.
	event.modify('minecraft:efficiency', enchantment => {
		enchantment.realMinLevel = 2
		enchantment.realMaxLevel = 7
	})
})
```

## What it does

Efficiency reports a minimum of 2 and a maximum of 7 through EnchantJS. Unbreaking keeps its range of 1 to 3. These values do not predict the levels an enchanting table will offer.
