---
title: "Add a research note to Alumentum"
topic_id: addon.kubethaum.addendum
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.addendum.example1
---

Append a note with a recipe link and an unlock requirement.

Save this in `kubejs/server_scripts/addendum.js`. Open a test world to load it.

## Syntax

`ThaumaturgeEvents.research(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { ... }` | Runs when the named event fires. |

`event.edit(entry)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `entry` | `'thaumaturge:alumentum'` | Research entry ID. |

`note.text(text)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `text` | `'Keep the fuel dry.'` | Page text or translation key. |

`note.recipe(recipeId)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `recipeId` | `'thaumaturge:crucible/alumentum'` | Recipe ID linked from this page. |

`note.requireResearch(entry)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `entry` | `'thaumaturge:hedge_alchemy'` | Research entry ID. |

`entry.addendum(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `note => { ... }` | Receives the object to configure. |

## Example

```javascript
ThaumaturgeEvents.research(event => {
  event.edit('thaumaturge:alumentum').addendum(note => {
    note.text('Keep the fuel dry.')
    note.recipe('thaumaturge:crucible/alumentum')
    note.requireResearch('thaumaturge:hedge_alchemy')
  })
})
```

## What it does

The loaded entry gained an addendum with the specified text, recipe and research requirement. The original two stages stayed in place.
