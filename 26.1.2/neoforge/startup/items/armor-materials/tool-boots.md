---
title: Choose a boots material
topic_id: core.startup.tool-boots
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.tool-boots.example
section: Startup scripts
related:
  - core.startup.tool-chestplate
  - core.startup.tool-helmet
  - core.startup.tool-leggings
  - core.startup.tool-animal
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

Use `.material('iron')` on the `boots` builder. The damage limit here measures durability.

`event.create(id, type)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:tool_boots'` | The registry name for the new entry. |
| `type` | `'boots'` | Selects the builder type. |

Builder calls in order — `.material('iron')`.

## Example

```javascript
// Target the item registry and use the callback to register entries.
StartupEvents.registry('item', event => {
	// Register kubejs:tool_boots with the settings below.
	// Give the entry its ID first, then select the builder type.
	event.create('kubejs:tool_boots', 'boots').material('iron')
})
```

## What it does

Using the iron material sets the maximum damage value to 195 for this armor item.
