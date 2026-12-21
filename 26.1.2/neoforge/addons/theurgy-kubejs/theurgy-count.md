---
title: Choose the Theurgy result wrapper
topic_id: addon.theurgy-kubejs.theurgy-count
kind: guide
addon_id: theurgy-kubejs
folders:
  - server_scripts
examples:
  - addon.theurgy-kubejs.theurgy-count.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Select the Theurgy class explicitly when Occultism is installed too.

## Syntax

`theurgyResult.of(stack, count)` uses the supplied count. Load the Theurgy class explicitly when Occultism is also present.

## Example

```javascript
// Run after the player enters the world.
PlayerEvents.loggedIn(event => {
	// Select the result helper from Theurgy.
	const theurgyResult = Java.loadClass('com.klikli_dev.theurgykubejs.RecipeResultWrapper')
	// Use an item stack and an explicit count.
	// Item, count.
	const alchemyOutput = theurgyResult.of(Item.of('minecraft:stick'), 7)
	console.info('Alchemy stack size ' + alchemyOutput.stack.getCount())
})
```

## What it does

The stack contains seven sticks. With both integrations installed, the global `RecipeResult` name resolved to Occultism.

## Stack results

A stack of three sticks retained count three. See [how to preserve the original stack count](theurgy-stack-wrapper.md).
