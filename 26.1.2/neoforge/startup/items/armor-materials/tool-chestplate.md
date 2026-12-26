---
title: Choose a chestplate material
topic_id: core.startup.tool-chestplate
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.tool-chestplate.example
section: Startup scripts
related:
  - core.startup.tool-boots
  - core.startup.tool-helmet
  - core.startup.tool-leggings
  - core.startup.tool-animal
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id, type).material(material)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:tool_chestplate'` | The registry name for the new entry. |
| `type` | `'chestplate'` | Selects the builder type. |
| `material` | `'iron'` | Material used to build the entry. |

Use `.material('iron')` on the `chestplate` builder. The damage limit here measures durability.

## Example

```javascript
// Target the item registry and use the callback to register entries.
StartupEvents.registry('item', event => {
	// Register kubejs:tool_chestplate with the settings below.
	// Give the entry its ID first, then select the builder type.
	event.create('kubejs:tool_chestplate', 'chestplate').material('iron')
})
```

## What it does

Using the iron material sets the maximum damage value to 240 for this armor item.
