---
title: "Remove all NBT from a stack"
topic_id: core.server.clear-tag
kind: guide
folders:
  - server_scripts
examples:
  - core.server.clear-tag.example1
---

Save this in `kubejs/server_scripts/clear-tag.js`. Start the server.

## Syntax

`mark.removeTag()`

Clears the stack’s NBT. This concerns stack data, separate from registry tag membership.

## Example

```javascript
// Handle the server load event.
ServerEvents.loaded(event => {
	// Create a stick with a grade of five.
	const mark=Item.of('minecraft:stick',{grade:5})
	mark.removeTag()
})
```

## What it does

A stick with a grade field exposed that field in `nbtString`. After `mark.removeTag()`, its NBT was absent and `nbtString` returned the text `null`.
