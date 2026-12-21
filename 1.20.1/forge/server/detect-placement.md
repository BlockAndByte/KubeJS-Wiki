---
title: "Detect block placement"
topic_id: core.server.detect-placement
kind: guide
folders:
  - server_scripts
examples:
  - core.server.detect-placement.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/detect-placement.js`

## Syntax

`BlockEvents.placed(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:oak_planks'` | Limits the callback to this target. |
| `callback` | `event => { … }` | Runs when `BlockEvents.placed` fires. |

The example reads `event.block` from the callback parameter.

## Example

```javascript
// The first argument selects the block. The function handles matching events.
BlockEvents.placed('minecraft:oak_planks', event =>
	console.info('placed ' + event.block.id)
)
```

## What it does

Filter `BlockEvents.placed` by `minecraft:oak_planks`. Placing planks on stone gave the callback the planks ID and reduced the held stack from two to one. The placement event exposed the farmland block, the entity and the level supplied to it.
