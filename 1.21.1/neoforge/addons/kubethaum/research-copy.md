---
title: "Adapt a copy of a research entry"
topic_id: addon.kubethaum.research-copy
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.research-copy.example1
---

Copy Alumentum and give the copy a separate title, position, icon and research note cost.

Save this in `kubejs/server_scripts/research-copy.js`. Open a test world to load it.

## Syntax

`ThaumaturgeEvents.research(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { ... }` | Runs when the named event fires. |

`event.copy(original, copy)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `original` | `'thaumaturge:alumentum'` | Entry to copy. |
| `copy` | `'kubejs:ember'` | ID for the new entry. |

`entry.title(title)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `title` | `'Ember'` | Title or translation key. |

`entry.position(column, row)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `column` | `10` | Horizontal position in the research tree. |
| `row` | `9` | Vertical position in the research tree. |

`entry.icon(item)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `item` | `'minecraft:blaze_powder'` | Item to display as the icon. |

`entry.parent(entry)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `entry` | `'thaumaturge:base_alchemy'` | Research entry ID. |

`entry.noteAspect(aspect, amount)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `aspect` | `'thaumaturge:ignis'` | Aspect ID to use. |
| `amount` | `3` | Units of this aspect on the note. |

`entry.complexity(complexity)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `complexity` | `2` | Research note complexity. |

## Example

```javascript
ThaumaturgeEvents.research(event => {
  // Keep the original entry intact.
  event.copy('thaumaturge:alumentum', 'kubejs:ember')
    .title('Ember')
    // Choose a free column and row.
    .position(10, 9)
    .clearIcons()
    .icon('minecraft:blaze_powder')
    .clearParents()
    .parent('thaumaturge:base_alchemy')
    // Specify the Ignis cost on the research note.
    .noteAspect('thaumaturge:ignis', 3)
    .complexity(2)
})
```

## What it does

The copy had two stages, one parent, one icon, complexity 2 and six note aspect units. The copy retained three Potentia and changed Ignis from one to three. Alumentum kept its original title and column.
