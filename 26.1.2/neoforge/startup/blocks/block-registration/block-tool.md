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

## What it does

The default state reports that drops require the correct tool. This example does not assign a tool tag.
