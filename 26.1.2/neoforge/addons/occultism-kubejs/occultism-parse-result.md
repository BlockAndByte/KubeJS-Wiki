---
title: Read an Occultism result string
topic_id: addon.occultism-kubejs.occultism-parse-result
kind: guide
addon_id: occultism-kubejs
folders:
  - server_scripts
examples:
  - addon.occultism-kubejs.occultism-parse-result.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Read a count from an item string.

## Syntax

`helper.ofString(text)` parses a quantity followed by the namespaced item ID. The example loads the Occultism wrapper explicitly.

## Example

```javascript
// Run once on the first player tick after the script loads.
let parseresultChecked = false

// Read a count from an item string.
PlayerEvents.tick(event => {
	if (parseresultChecked) return
	parseresultChecked = true
	// Select the Occultism result helper.
	const helper = Java.loadClass('com.klikli_dev.occultism_kubejs.component.RecipeResultWrapper')
	// Convert the item string into a recipe result.
	const result = helper.ofString('4x minecraft:birch_planks')
	console.info('Parsed planks ' + result.stack.getCount())
})
```

## What it does

The result contains four birch planks. The helper reads the quantity before the identifier.
