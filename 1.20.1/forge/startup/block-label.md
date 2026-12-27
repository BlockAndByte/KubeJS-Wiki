---
title: "Name a block and its item"
topic_id: core.startup.block-label
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-label.example1
---

Save this in `kubejs/startup_scripts/block-label.js`. Restart the server.

## Syntax

`event.create(id).displayName(text).tag(tag)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'sample_tile'` | Registry name for the new entry. |
| `text` | `'Amber Tile'` | Name shown in game for the registered entry. |
| `tag` | `'kubejs:amber_tiles'` | Identifies the tag. |

## Example

```javascript
// Select the block registry and supply the callback.
StartupEvents.registry('block',event=>{
	// Name the tile and tag both the block and its item.
	event.create('sample_tile').displayName('Amber Tile').tag('kubejs:amber_tiles')
})
```

### Example with optional settings

Replace `event.create('sample_tile')` with the following expression. Keep the rest of the chain in place.

`event.create('sample_tile').hardness(2).resistance(6).soundType('wood').lightLevel(0.6)`

- `.hardness(2)` Sets the mining hardness to 2.
- `.resistance(6)` Sets blast resistance to 6.
- `.soundType('wood')` Uses wood sounds.
- `.lightLevel(0.6)` Sets the light level to 0.6 on the builder’s fractional scale.

## What it does

The client displayed Amber Tile for both the block translation and its held item. Calling `tag()` added both forms to the amber tiles tag. Neither belonged to the logs tag.
