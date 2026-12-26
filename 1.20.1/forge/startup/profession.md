---
title: "Register a villager profession"
topic_id: core.startup.profession
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.profession.example1
---

Save this in `kubejs/startup_scripts/profession.js`. Restart the server.

## Syntax

`event.create(id).block(block).maxTickets(count).validRange(range)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'desk'` | Registry name for the new entry. |
| `block` | `'minecraft:oak_log'` | Block to use. |
| `count` | `2` | Number of tickets available at the point of interest. |
| `range` | `8` | Range around the point of interest considered valid. |

## Example

```javascript
// Set up the job site first.
StartupEvents.registry('point_of_interest_type', event => {
	// Define a job site for all oak log states.
	event.create('desk').block('minecraft:oak_log').maxTickets(2).validRange(8)
})
// Select the profession registry and supply a builder callback.
StartupEvents.registry('villager_profession', event => {
	// Choose the site, requested items, secondary block and work sound.
	event.create('scribe').poiType('kubejs:desk').requestedItems(['minecraft:book','minecraft:paper']).secondaryPoi(['minecraft:bookshelf']).workSound('minecraft:block.anvil.use')
})
```

## What it does

The scribe accepted the desk as both a held and acquirable job site. The registered data listed two requested items, one secondary block and the anvil work sound.
