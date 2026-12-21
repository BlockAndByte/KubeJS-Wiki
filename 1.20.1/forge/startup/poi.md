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

`event.create(id)`

`id` — The registry name for the new entry.

Builder calls in order — `.block('minecraft:oak_log')`, `.maxTickets(2)`, `.validRange(8)`.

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
