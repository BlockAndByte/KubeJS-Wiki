---
title: "Change a stack limit"
topic_id: core.startup.stack-size
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.stack-size.example1
---

Save this in `kubejs/startup_scripts/stack-size.js`. Restart the server.

## Syntax

`item.maxStackSize` changes the limit for the existing stick item.

## Example

```javascript
// Change an existing item at startup.
ItemEvents.modification(event => {
	// Select the stick and set its stack limit.
	event.modify('minecraft:stick', item => {
		item.maxStackSize = 16
	})
})
```

To combine settings for `minecraft:stick`, add this line at the start of the `item => { … }` callback.

- `item.burnTime = 800`

## What it does

A stick reported a maximum of 16 after startup.
