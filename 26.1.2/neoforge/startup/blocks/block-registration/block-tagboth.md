---
title: Assign both block and item tags
topic_id: core.startup.block-tagboth
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-tagboth.example
section: Startup scripts
related:
  - core.startup.block-view
  - core.startup.block-traits-dry
  - core.startup.block-traits-solid
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id).tagBoth(tagBoth)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:block_tagboth'` | Registry name for the new entry. |
| `tagBoth` | `'kubejs:example_tagboth'` | Tag shared by the block and its item form. |

## Example

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_tagboth with the settings below.
	event.create('kubejs:block_tagboth').tagBoth('kubejs:example_tagboth')
})
```

### Example with optional settings

Replace `event.create('kubejs:block_tagboth')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:block_tagboth').hardness(2).resistance(6).soundType('wood').lightLevel(0.6)`

- `.hardness(2)` Sets the mining hardness to 2.
- `.resistance(6)` Sets blast resistance to 6.
- `.soundType('wood')` Uses wood sounds.
- `.lightLevel(0.6)` Sets the light level to 0.6 on the builder’s fractional scale.

## What it does

Adds `kubejs:example_tagboth` to both the block and its inventory item. The registered block and item tag lists were checked separately.
