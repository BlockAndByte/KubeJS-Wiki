---
title: "Register a point of interest"
topic_id: core.startup.poi
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.poi.example1
---

Save this in `kubejs/startup_scripts/poi.js`. Restart the server.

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
// Select the point of interest registry and supply its callback.
StartupEvents.registry('point_of_interest_type', event => {
	// Use every oak log state and set capacity and range.
	event.create('desk').block('minecraft:oak_log').maxTickets(2).validRange(8)
})
```

## What it does

The entry contained three oak log states with two tickets and a valid range of eight. This checks the registered definition only.
