---
title: "Give a block and its item different tags"
topic_id: core.startup.separate-tags
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.separate-tags.example1
---

Save this in `kubejs/startup_scripts/separate-tags.js`. Restart the server.

Use one registration per block ID. Other examples reuse the same ID with different settings.

## Syntax

`event.create(id).unbreakable().requiresTool(enabled).tagBlock(id).tagItem(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `create.id` | `'ledge'` | Registry name for the new entry. |
| `enabled` | `false` | Controls whether collecting drops requires the correct tool. |
| `tagBlock.id` | `'kubejs:onlyblock'` | Identifies the entry. |
| `tagItem.id` | `'kubejs:onlyitem'` | Identifies the entry. |

`.tagBlock(id)` targets blocks. Use `.tagItem(id)` to tag the corresponding inventory item.

## Example

```javascript
// Select the block registry and provide the callback.
StartupEvents.registry('block', event => {
	// Register the ledge as unbreakable.
	event.create('ledge').unbreakable().requiresTool(false)
		.tagBlock('kubejs:onlyblock').tagItem('kubejs:onlyitem')
})
```

## What it does

Only the block had the first tag. Only the inventory item had the second.
