---
title: "Reorder the stages of a research copy"
topic_id: addon.kubethaum.stage-order
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.stage-order.example1
---

Replace the stages on a separate copy of Hedge Alchemy.

Save this in `kubejs/server_scripts/stage-order.js`. Open a test world to load it.

## Syntax

`ThaumaturgeEvents.research(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { ... }` | Runs when the named event fires. |

`event.copy(original, copy)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `original` | `'thaumaturge:hedge_alchemy'` | Entry to copy. |
| `copy` | `'kubejs:practice'` | ID for the new entry. |

`entry.title(title)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `title` | `'Practice'` | Title or translation key. |

`entry.position(column, row)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `column` | `11` | Horizontal position in the research tree. |
| `row` | `9` | Vertical position in the research tree. |

`stage.text(text)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `text` | `'Draft'`, `'Finish'`, `'Start'` | Page text or translation key. |

`entry.stage(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `stage => { ... }` | Receives the object to configure. |

`stage.craftAny(items, count)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `items` | `['minecraft:torch', 'minecraft:soul_torch']` | Alternative item IDs that satisfy this requirement. |
| `count` | `1` | Required quantity. |

`entry.insertStage(index, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `index` | `0` | Zero-based stage position. |
| `callback` | `stage => { ... }` | Receives the object to configure. |

`entry.removeStage(index)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `index` | `1` | Zero-based stage position. |

## Example

```javascript
ThaumaturgeEvents.research(event => {
  // Use a separate ID for the new entry.
  let entry = event.copy('thaumaturge:hedge_alchemy', 'kubejs:practice')
  entry.title('Practice')
  // Choose a free location.
  entry.position(11, 9)
  entry.clearAddenda().clearStages()
  entry.stage(stage => stage.text('Draft'))
  entry.stage(stage => stage.text('Finish'))
  // Insert the new first stage.
  entry.insertStage(0, stage => {
    stage.text('Start')
    // Either recipe output counts.
    stage.craftAny(['minecraft:torch', 'minecraft:soul_torch'], 1)
  })
  entry.removeStage(1)
})
```

## What it does

The loaded copy had two stages, Start and Finish. Start had one crafting rule. The temporary Draft stage was gone.
