---
title: Tag only the block item
topic_id: core.startup.block-tagitem
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-tagitem.example
section: Startup scripts
related:
  - core.startup.block-tag
  - core.startup.block-tagblock
  - core.startup.block-tool-option
  - core.startup.block-falling-color
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id).tagItem(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `create.id` | `'kubejs:block_tagitem'` | Registry name for the new entry. |
| `tagItem.id` | `'kubejs:example_tagitem'` | Identifies the entry. |

## Example

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_tagitem with the settings below.
	event.create('kubejs:block_tagitem').tagItem('kubejs:example_tagitem')
})
```

### Example with optional settings

Replace `event.create('kubejs:block_tagitem')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:block_tagitem').hardness(2).resistance(6).soundType('wood').lightLevel(0.6)`

- `.hardness(2)` Sets the mining hardness to 2.
- `.resistance(6)` Sets blast resistance to 6.
- `.soundType('wood')` Uses wood sounds.
- `.lightLevel(0.6)` Sets the light level to 0.6 on the builder’s fractional scale.

## What it does

Adds `kubejs:example_tagitem` to the inventory item only. The registered block and item tag lists were checked separately.
