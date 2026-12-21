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

`event.create(id)`

`id` — The registry name for the new entry.

Builder calls in order — `.requiresTool()`, `.requiresTool(false)`.

## Example

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_tool_option with the settings below.
	event.create('kubejs:block_tool_option').requiresTool().requiresTool(false)
})
```

## What it does

Enables and then disables the correct-tool requirement. The final flag is `false`.
