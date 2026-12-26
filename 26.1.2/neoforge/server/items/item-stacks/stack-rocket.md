---
title: Set firework flight duration
topic_id: core.server.stack-rocket
kind: guide
folders:
  - server_scripts
examples:
  - core.server.stack-rocket.example
section: Server scripts
related:
  - core.server.stack-entity-data
  - core.server.stack-damage
  - core.server.stack-set-lore
  - core.server.stack-base-color
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`Item.fireworks(data)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `data` | `{ flight_duration: 2, explosions: [] }` | Firework properties used to build the rocket. |

`rocket.flightDuration()`

`Item.fireworks(data)` takes a flight duration and an explosion list. Read `flightDuration()` on the resulting component.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Build firework data with a flight duration and no explosions.
	const rocket = Item.fireworks({ flight_duration: 2, explosions: [] })
	console.info('stack-rocket ' + rocket.flightDuration())
})
```

## What it does

Builds a fireworks component with flight duration 2 and no explosions. The log reads the duration back from the component.
