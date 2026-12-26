---
title: "Combine a pattern and a list in a tag filter"
topic_id: core.server.tag-regex-list
kind: guide
folders:
  - server_scripts
examples:
  - core.server.tag-regex-list.example1
---

Save this in `kubejs/server_scripts/tag-regex-list.js`. Start the server.

## Syntax

`event.add(tag, entry)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `tag` | `'kubejs:toolset'` | The tag to change. |
| `entry` | <code>[/^minecraft:diamond_(hoe&#124;pickaxe)$/,['minecraft:stick','minecraft:flint']]</code> | Entry or list of entries to include in the tag. |

## Example

```javascript
// Edit item tags as the server loads.
ServerEvents.tags('item',event=>{
	// Give toolset the matching diamond tools and the two items in the nested list.
	event.add('kubejs:toolset',[/^minecraft:diamond_(hoe|pickaxe)$/,['minecraft:stick','minecraft:flint']])
	// Remove matching pickaxes and flint from toolset.
	event.remove('kubejs:toolset',[/pickaxe$/,'minecraft:flint'])
})
```

## What it does

The resulting tag contained a diamond hoe and a stick. A diamond axe never matched the pattern.
