---
title: "Match an enchantment level range"
topic_id: addon.morejs.match-an-enchantment-level-range
kind: guide
addon_id: morejs
section: Addons
folders:
  - server_scripts
examples:
  - addon.morejs.match-an-enchantment-level-range.example1
---

Requires [MoreJS 1.21.1-0.16.0+neoforge](overview.md).

Save this in `kubejs/server_scripts/morejs_match-an-enchantment-level-range.js`. Restart Minecraft.

## Syntax

`new Range(min, max)` includes both limits. `hasEnchantment(id, range)` checks the level as well as the enchantment ID.

## Example

```javascript
// Check which enchantment levels fit an inclusive range.
ServerEvents.loaded(event => {
	// Load the range type accepted by MoreJS.
	const Range = Java.loadClass('com.almostreliable.morejs.features.villager.IntRange')
	// Supply the lowest and highest accepted levels.
	const levels = new Range(1, 2)
	console.info('Accepts level two: ' + levels.test(2))
	console.info('Accepts level three: ' + levels.test(3))
})
```

## What it does

The range matched Sharpness II in a separate test menu. Passing the number `1` or the array `[1, 1]` correctly excluded it.

## Issues

> Passing a constructed `IntRange` to `hasEnchantment` also matched Sharpness II when its bounds were 3–4. For this argument, use a number or an array of two numbers.
