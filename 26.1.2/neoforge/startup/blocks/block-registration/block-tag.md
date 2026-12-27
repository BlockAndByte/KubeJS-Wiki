---
title: Tag a block and its item
topic_id: core.startup.block-tag
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-tag.example
section: Startup scripts
related:
  - core.startup.block-hardness
  - core.startup.block-falling-color
  - core.startup.block-tagblock
  - core.startup.block-tagitem
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id).tag(tag)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:block_tag'` | Registry name for the new entry. |
| `tag` | `'kubejs:example_tag'` | Identifies the tag. |

## Example

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_tag with the settings below.
	event.create('kubejs:block_tag').tag('kubejs:example_tag')
})
```

### Example with optional settings

Replace `event.create('kubejs:block_tag')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:block_tag').hardness(2).resistance(6).soundType('wood').lightLevel(0.6)`

- `.hardness(2)` Sets the mining hardness to 2.
- `.resistance(6)` Sets blast resistance to 6.
- `.soundType('wood')` Uses wood sounds.
- `.lightLevel(0.6)` Sets the light level to 0.6 on the builder’s fractional scale.

## What it does

Adds `kubejs:example_tag` to both the block and its inventory item. The registered block and item tag lists were checked separately.
