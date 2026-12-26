---
title: Choose an animal armor material
topic_id: core.startup.tool-animal
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.tool-animal.example
section: Startup scripts
related:
  - core.startup.tool-helmet
  - core.startup.tool-leggings
  - core.startup.tool-chestplate
  - core.startup.tool-boots
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id, type).material(material)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:tool_animal'` | The registry name for the new entry. |
| `type` | `'animal_armor'` | Selects the builder type. |
| `material` | `'iron'` | Material used to build the entry. |

Use `.material('iron')` on the `animal_armor` builder. The damage limit here measures durability.

## Example

```javascript
// Target the item registry and use the callback to register entries.
StartupEvents.registry('item', event => {
	// Register kubejs:tool_animal with the settings below.
	// Give the entry its ID first, then select the builder type.
	event.create('kubejs:tool_animal', 'animal_armor').material('iron')
})
```

## What it does

Using the iron material sets the maximum damage value to 240 for this armor item.
