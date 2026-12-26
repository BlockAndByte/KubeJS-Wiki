---
title: "Read the six directions"
topic_id: core.server.direction-alias
kind: guide
folders:
  - server_scripts
examples:
  - core.server.direction-alias.example1
---

Save this in `kubejs/server_scripts/direction-alias.js` and start the server or reopen the world.

## Syntax

`Direction.ALL` holds the directions. `Facing.UP` and `Direction.up` identify the same direction.

## Example

```javascript
// Read the six directions.
ServerEvents.loaded(event => {
	console.info('Directions: ' + Direction.ALL.size())
	console.info('Same direction: ' + (Direction.up === Facing.UP))
})
```

## What it does

The server log shows the following values.

- `Directions: 6`
- `Same direction: true`
