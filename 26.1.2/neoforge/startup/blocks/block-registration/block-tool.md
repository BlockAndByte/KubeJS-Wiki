---
title: Require a correct tool for drops
topic_id: core.startup.block-tool
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-tool.example
section: Startup scripts
related:
  - core.startup.block-unbreakable
  - core.startup.block-collision
  - core.startup.block-jump
  - core.startup.block-tool-option
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id).requiresTool()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:block_tool'` | Registry name for the new entry. |

## Example

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_tool with the settings below.
	event.create('kubejs:block_tool').requiresTool()
})
```

### Example with optional settings

Replace `event.create('kubejs:block_tool')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:block_tool').hardness(2).resistance(6).soundType('wood').lightLevel(0.6)`

- `.hardness(2)` Sets the mining hardness to 2.
- `.resistance(6)` Sets blast resistance to 6.
- `.soundType('wood')` Uses wood sounds.
- `.lightLevel(0.6)` Sets the light level to 0.6 on the builder’s fractional scale.

## What it does

The default state reports that drops require the correct tool. This example does not assign a tool tag.
