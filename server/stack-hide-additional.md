---
layout: wiki
title: "Hide attribute modifiers in tooltip data"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the item stack used below.
	const stack = Item.of(
		'minecraft:diamond_hoe[tooltip_display={ hidden_components: ["minecraft:attribute_modifiers"] }]'
	)
	console.info('stack-hide-additional ' + stack.toItemString())
})
```

## What it does

Lists only `minecraft:attribute_modifiers` in the hidden components.

## Issues

> On the tested build, calling `stack.setAdditionalTooltipHidden()` raised a Java method conflict (`IncompatibleClassChangeError`) and stopped the event handler. Supply the component when creating the stack, as shown above.
