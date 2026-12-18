---
title: Override the enchantment glint
topic_id: core.server.stack-glint
kind: guide
folders:
  - server_scripts
examples:
  - core.server.stack-glint.example
section: Server scripts
related:
  - core.server.stack-find
  - core.server.stack-name
  - core.server.stack-item-parser
  - core.server.stack-item-json
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the item stack used below.
	// Item ID, component values.
	const stack = Item.of('minecraft:diamond_hoe', {
		'minecraft:enchantment_glint_override': true
	})
	console.info('stack-glint ' + stack.toItemString())
})
```

## What it does

Sets the glint override to `true` without adding enchantments.

## Issues

> On KubeJS 26.1.2-8.0.8, calling `stack.setGlintOverride(true)` raised a Java method conflict (`IncompatibleClassChangeError`) and stopped the event handler. Supply the component when creating the stack, as shown above.
