---
title: Find a named block in an altar pattern
topic_id: addon.summoningrituals.summoningrituals-query
kind: guide
addon_id: summoningrituals
folders:
  - server_scripts
examples:
  - addon.summoningrituals.summoningrituals-query.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Name a log position so a script can look it up. Use this flint and steel example on its own.

## Syntax

`b.queryableTag(offset, tagId, name)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `offset` | `[1, 0, 0]` | Relative block position in the structure pattern. |
| `tagId` | `'minecraft:logs'` | Tag used to match the block at this position. |
| `name` | `'wood'` | Name used to retrieve this match later. |

`queryableTag(offset, tagId, name)` records a relative position, an allowed block tag and the name used to look up that position.

## Example

```javascript
// Name a log position so a script can look it up.
ServerEvents.recipes(event => {
	// Use flint to start the ritual and an iron ingot as the input.
	event.recipes.summoningrituals.altar('minecraft:flint')
		.input('minecraft:iron_ingot')
		.output(SummoningItem.of('minecraft:flint_and_steel'))
		// Offset, block tag, query name.
		.blockPattern(b => b.queryableTag([1, 0, 0], 'minecraft:logs', 'wood'))
		.id('kubejs:altar_query')
})
```

## What it does

The wood query returned an eastward offset for a north-facing altar and a southward offset for an east-facing altar.
