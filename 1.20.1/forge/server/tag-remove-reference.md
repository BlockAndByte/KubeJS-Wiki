---
title: "Remove a nested tag reference"
topic_id: core.server.tag-remove-reference
kind: guide
folders:
  - server_scripts
examples:
  - core.server.tag-remove-reference.example1
---

Save this in `kubejs/server_scripts/tag-remove-reference.js`. Start the server.

## Syntax

`event.remove(tagId, entry)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `tagId` | `'kubejs:pantry'` | Tag to remove matching entries from. |
| `entry` | `'#kubejs:fruit'` | Entry to exclude from the tag. |

`event.remove(tagId, entry)` takes a direct item ID or a nested tag reference beginning with `#`. Removing one route can leave the other intact.

## Example

```javascript
// Edit item tags as the server loads.
ServerEvents.tags('item',event=>{
	// Fill the fruit tag with apples and melon slices.
	event.add('kubejs:fruit',['minecraft:apple','minecraft:melon_slice'])
	// Add the fruit tag and a carrot to the pantry.
	event.add('kubejs:pantry',['#kubejs:fruit','minecraft:carrot'])
	// Remove the fruit tag reference from the pantry.
	event.remove('kubejs:pantry','#kubejs:fruit')
})
```

## What it does

The pantry retained the carrot and lost the apple. The fruit tag still contained the apple.
