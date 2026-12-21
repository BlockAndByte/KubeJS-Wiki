---
title: Use a tag as the source of sulfur
topic_id: addon.theurgy-kubejs.theurgy-log-sulfur
kind: guide
addon_id: theurgy-kubejs
folders:
  - startup_scripts
examples:
  - addon.theurgy-kubejs.theurgy-log-sulfur.example
section: Addons
---

**Folder** [`kubejs/startup_scripts/`](../../startup/index.md)

Register a sulfur item with a source chosen from the vanilla logs tag. Restart Minecraft after saving.

## Syntax

Clear the default item with `.sourceItem(null)` before calling `.sourceTag(id)`. Use the tag ID without a leading hash.

## Example

```javascript
// Register the sulfur item during startup.
// Target the item registry and use the callback to register entries.
StartupEvents.registry('item', event => {
	// Clear the default stone source before setting the item tag.
	// Give the entry its ID first, then select the builder type.
	event.create('kubejs:log_sulfur', 'theurgy:alchemical_sulfur')
		.sourceItem(null)
		.sourceTag('minecraft:logs')
		.sourceName('Logs')
		.derivativeTier('common')
		.sulfurType('logs')
		.jarIcon('minecraft:glass_bottle')
})
```

## What it does

The registered item resolves to a source stack in the logs tag. With only `sourceTag()`, the default stone source took priority. For niter items, `niterIcon()` changed the source item in this version. Use `jarIcon()` to set a jar icon while keeping the source item.
