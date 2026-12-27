---
title: "Control which items appear in a creative tab"
topic_id: core.startup.creative-tab-visibility
kind: guide
checked_kubejs: 26.1.2-8.0.9
folders:
  - startup_scripts
examples:
  - core.startup.creative-tab-visibility.example1
---

Place a carrot after the iron hoe and control which hoes appear in the tab and its search entries.

Save this in `kubejs/startup_scripts/creative-tab-visibility.js`. Restart Minecraft and open a world.

## Syntax

`StartupEvents.modifyCreativeTab(id, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'minecraft:tools_and_utilities'` | Selects Tools & Utilities. |
| `callback` | `event => { … }` | Edits the entries when the tab is built. |

`event.addAfter(anchor, items)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `anchor` | `'minecraft:iron_hoe'` | Places the new entry after this item. |
| `items` | `['minecraft:carrot']` | Lists the items to insert. |

`event.removeFromParent(item)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `item` | `'minecraft:stone_hoe'` | Hides this item from the parent tab. |

`event.removeFromSearch(item)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `item` | `'minecraft:wooden_hoe'` | Hides this item from this tab’s search entries. |

## Example

```javascript
// Select Tools & Utilities and edit its entries.
StartupEvents.modifyCreativeTab('minecraft:tools_and_utilities', event => {
  // Insert the carrot immediately after the iron hoe.
  event.addAfter('minecraft:iron_hoe', ['minecraft:carrot'])
  event.removeFromParent('minecraft:stone_hoe')
  event.removeFromSearch('minecraft:wooden_hoe')
})
```

## What it does

The carrot followed the iron hoe in both lists. The check read the rebuilt tab contents.

| Item | Parent tab | Tab search entries |
| --- | --- | --- |
| Stone hoe | Hidden | Present |
| Wooden hoe | Present | Hidden |
| Diamond hoe | Present | Present |

A different tab can still contribute an item to the global search results.

## Related tasks

- [Create a separate tab](orchard-tab.md)
