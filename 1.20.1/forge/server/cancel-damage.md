---
title: "Cancel incoming damage"
topic_id: core.server.cancel-damage
kind: guide
folders:
  - server_scripts
examples:
  - core.server.cancel-damage.example1
---

Save this in `kubejs/server_scripts/cancel-damage.js`. Start the server.

## Syntax

`event.cancel()`

In the pig hurt listener, cancel hits of three health points or less.

## Example

```javascript
// Protect pigs from light hits, but let stronger attacks through.
EntityEvents.hurt('minecraft:pig', event => {
	if (event.damage <= 3) event.cancel()
})
```

## What it does

Hits of three damage or less are canceled. A pig stayed at ten health after a hit of three. A subsequent hit of 40 killed it. A pig with 10 health received 12 points of fall damage. With no cancellation, the event reported the full incoming amount, including damage beyond the remaining health.
