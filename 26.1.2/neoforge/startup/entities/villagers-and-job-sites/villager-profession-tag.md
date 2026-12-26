---
title: Select job sites by tag
topic_id: core.startup.villager-profession-tag
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.villager-profession-tag.example
section: Startup scripts
related:
  - core.startup.point-of-interest-type-limits
  - core.startup.villager-profession-id
  - core.startup.villager-profession-secondary
  - core.startup.villager-profession-request
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id).poiTypeTag(tagId)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:villager_profession_tag'` | Registry name for the new entry. |
| `tagId` | `'minecraft:acquirable_job_site'` | Point-of-interest tag linked to this profession. |

`poiTypeTag(tagId)` selects job sites by tag. Pass the ID without a leading `#`.

## Example

```javascript
// Target the villager_profession registry and use the callback to register entries.
StartupEvents.registry('villager_profession', event => {
	// Register kubejs:villager_profession_tag with the settings below.
	event.create('kubejs:villager_profession_tag').poiTypeTag('minecraft:acquirable_job_site')
})
```

## What it does

The job site predicate accepts the farmer and librarian job sites and rejects `minecraft:home`.
