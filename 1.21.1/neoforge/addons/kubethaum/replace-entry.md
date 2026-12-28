---
title: "Replace an existing research entry"
topic_id: addon.kubethaum.replace-entry
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.replace-entry.example1
---

Replace the whole Alumentum definition. This removes its existing requirements and stages, so test in a new world.

Save this in `kubejs/server_scripts/replace-entry.js`. Open a test world to load it.

## Syntax

`ThaumaturgeEvents.research(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { ... }` | Runs when the named event fires. |

`event.replace(entry)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `entry` | `'thaumaturge:alumentum'` | Research entry ID. |

`entry.category(category)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `category` | `'thaumaturge:alchemy'` | Research category ID. |

`entry.title(title)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `title` | `'Fuel Notes'` | Title or translation key. |

`entry.position(column, row)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `column` | `2` | Horizontal position in the research tree. |
| `row` | `-1` | Vertical position in the research tree. |

`entry.icon(item)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `item` | `'minecraft:coal'` | Item to display as the icon. |

`stage.text(text)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `text` | `'Read the fuel notes.'` | Page text or translation key. |

`stage.obtain(item)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `item` | `'minecraft:coal'` | Item ID. |

`stage.craft(item)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `item` | `'minecraft:torch'` | Item ID. |

`entry.stage(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `stage => { ... }` | Receives the object to configure. |

## Example

```javascript
ThaumaturgeEvents.research(event => {
  event.replace('thaumaturge:alumentum')
    .category('thaumaturge:alchemy')
    .title('Fuel Notes')
    // Reuse the original location.
    .position(2, -1)
    .icon('minecraft:coal')
    .autoUnlock()
    .stage(stage => {
      stage.text('Read the fuel notes.')
      stage.obtain('minecraft:coal')
      stage.craft('minecraft:torch')
    })
})
```

## What it does

The registry had one stage, one obtain rule, one craft rule and the automatic unlock flag. The original parent list was gone. This checks the definition only.
