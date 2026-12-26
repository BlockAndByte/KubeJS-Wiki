---
title: Set the scale of cows
topic_id: addon.entityjs.entityjs-scale
kind: guide
addon_id: entityjs
folders:
  - startup_scripts
examples:
  - addon.entityjs.entityjs-scale.example
section: Addons
---

**Folder** [`kubejs/startup_scripts/`](../../startup/index.md)

Use EntityJS to set the scale value for one species.

## Syntax

`builder.scale(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `entity => { … }` | Returns the size multiplier for the rendered model. |

Pass a callback to `builder.scale`. The example returns a scale factor of 1.5 for cows.

## Example

```javascript
// Apply the EntityJS change during startup
EntityJSEvents.modifyEntity(event => {
	// Set the scale of cows
	// Select minecraft:cow and apply the changes in the callback.
	event.modify('minecraft:cow', builder => {
		builder.scale(entity => 1.5)
	})
})
```

## What it does

The server reports a scale of `1.5` for cows. Sheep retain their usual scale.
