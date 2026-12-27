---
title: "Change the hardness of stone"
topic_id: core.startup.change-block-hardness
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.change-block-hardness.example1
---

Adjust how long it takes to break an existing block.

Save this in `kubejs/startup_scripts/change-block-hardness.js`. Restart Minecraft and open a world.

## Syntax

`BlockEvents.modification(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when existing blocks can be edited. |

`event.modify(id, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'minecraft:stone'` | Targets stone. |
| `callback` | `block => { … }` | Receives the block settings. |

The assignment sets the `destroySpeed` property to `4`.

## Example

```javascript
// Change existing block settings.
BlockEvents.modification(event => {
  // Select the existing ID and edit its settings.
  event.modify('minecraft:stone', block => {
    block.destroySpeed = 4
  })
})
```

To combine settings for `minecraft:stone`, add these lines at the start of the `block => { … }` callback.

- `block.explosionResistance = 18`
- `block.soundType = 'wood'`

## What it does

The default stone state reported a destroy speed of 4. Dirt still reported 0.5.
