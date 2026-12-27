---
title: Turn off the correct tool requirement
topic_id: core.startup.block-tool-option
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-tool-option.example
section: Startup scripts
related:
  - core.startup.block-tagblock
  - core.startup.block-tagitem
  - core.startup.block-tool
  - core.startup.block-tag
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id).requiresTool().requiresTool(enabled)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:block_tool_option'` | Registry name for the new entry. |
| `enabled` | `false` | Controls whether collecting drops requires the correct tool. |

## Example

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_tool_option with the settings below.
	event.create('kubejs:block_tool_option').requiresTool().requiresTool(false)
})
```

### Example with optional settings

Replace `event.create('kubejs:block_tool_option')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:block_tool_option').hardness(2).resistance(6).soundType('wood').lightLevel(0.6)`

- `.hardness(2)` Sets the mining hardness to 2.
- `.resistance(6)` Sets blast resistance to 6.
- `.soundType('wood')` Uses wood sounds.
- `.lightLevel(0.6)` Sets the light level to 0.6 on the builder’s fractional scale.

## What it does

Enables and then disables the correct-tool requirement. The final flag is `false`.
