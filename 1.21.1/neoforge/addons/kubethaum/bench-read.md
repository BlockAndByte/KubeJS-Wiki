---
title: "Compare recipe cost with workbench affordability"
topic_id: addon.kubethaum.bench-read
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.bench-read.example1
---

Install [the clay brick recipe](bench-brick.md). Put one clay ball in the arcane workbench and take the bricks with at least seven local vis available. Leave the wand slot empty.

Save this in `kubejs/server_scripts/bench-read.js`. Open a test world to load it.

## Syntax

`ThaumaturgeEvents.arcaneCraftCost(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { ... }` | Runs when the named event fires. |

## Example

```javascript
ThaumaturgeEvents.arcaneCraftCost(event => {
  let recipe = event.getRecipe()
  console.info('Recipe cost ' + recipe.visCost() + ' affordable ' + event.isAffordable())
})
```

## What it does

The test prepared an arcane workbench for a Survival player with all research granted. The client clicked the result slot. The same line appeared three times across preview and pickup, so do not count these calls as completed crafts. The workbench reported a base cost of seven and sufficient funds. Taking the output consumed the clay ball and put two bricks on the cursor.
