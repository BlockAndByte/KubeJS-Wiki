---
title: "Spawn a pig above a hay bale"
topic_id: core.server.spawn-at-block
kind: guide
folders:
  - server_scripts
examples:
  - core.server.spawn-at-block.example1
---

Save this in `kubejs/server_scripts/spawn-at-block.js`. Start the server.

## Syntax

`event.block.up.createEntity(type)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `type` | `'minecraft:pig'` | Entity type to create. |

`pig.spawn()`

Create the pig one block above the clicked hay bale. Call `spawn()` to add it to the level.

## Example

```javascript
// Handle right-clicks on hay bales.
BlockEvents.rightClicked('minecraft:hay_block', event => {
	if (event.hand != 'main_hand') return

	// Create a pig one block above the hay bale.
	const pig = event.block.up.createEntity('minecraft:pig')
	pig.spawn()
})
```

## What it does

Right-click a hay bale with the main hand to spawn one pig above it. Leave space above the bale. Offhand use and clicking stone produced no pig. The block helper creates an entity at the block coordinates in the same level. Calling `spawn()` adds it to the world.
