---
title: Keep a namespaced Theurgy result
topic_id: addon.theurgy-kubejs.theurgy-stack-wrapper
kind: guide
addon_id: theurgy-kubejs
folders:
  - server_scripts
examples:
  - addon.theurgy-kubejs.theurgy-stack-wrapper.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Pass a stack to the Theurgy result helper.

## Syntax

`helper.wrap(stack)` takes an existing item stack. Construct the stack with its full item ID and count before passing it to the wrapper.

## Example

```javascript
// Run once on the first player tick after the script loads.
let stackwrapperChecked = false

// Pass a stack to the Theurgy result helper.
PlayerEvents.tick(event => {
	if (stackwrapperChecked) return
	stackwrapperChecked = true
	// Load the Theurgy helper explicitly.
	const helper = Java.loadClass('com.klikli_dev.theurgykubejs.RecipeResultWrapper')
	// Keep the full identifier and quantity in a stack.
	// Item, count.
	const result = helper.wrap(Item.of('minecraft:diamond', 3))
	console.info('Theurgy stack ' + result.stack.id + '/' + result.stack.getCount())
})
```

## What it does

The result holds three diamonds. Loading the helper by its full name also works with Occultism installed.

## Issues

> On Theurgy KubeJS 1.6.0 the string reader stopped at the colon in a namespaced item ID. The helper could reject the result or leave part of the ID unread. Pass an item stack as shown above.
