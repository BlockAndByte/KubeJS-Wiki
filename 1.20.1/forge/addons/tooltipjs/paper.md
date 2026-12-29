---
title: "Edit tooltip lines in advanced mode"
summary: "Switch between a short crafting example and an expanded list on paper with F3 + H."
topic_id: addon.tooltipjs.paper
kind: guide
addon_id: tooltipjs
section: Addons
folders:
  - client_scripts
examples:
  - addon.tooltipjs.paper.example1
---

Switch between a short crafting example and an expanded list on paper with F3 + H.

Requires [TooltipJS 1.0.1](overview.md). Save the script in `kubejs/client_scripts/mods/tooltipjs/paper.js`.

## Syntax

`TooltipJSEvents.itemToolTip(item, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `item` | `'minecraft:paper'` | Only handle this item. |
| `callback` | `event => { … }` | Edit the text lines. |

`event.addAdvanced(item, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `item` | `event.stack.item` | Choose the current item. |
| `callback` | `(stack, advanced, lines) => { … }` | Receive the stack, advanced flag and editable line wrapper. |

Use `lines.tooltips().size()` to find where the new lines begin. Indexes start at zero. Each insertion or removal shifts the following lines.

`lines.add(line)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `line` | `Text.gold('Crafting uses')` | Append a heading. |

`lines.addAll(entries)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `entries` | `[Text.of('Book'), Text.of('Map')]` | Append the recipes in order. |

`lines.set(index, line)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `index` | `start` | Select the new heading. |
| `line` | `Text.aqua('Crafting and trading')` | Replace its text and color. |

`lines.add(index, line)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `index` | `start + 2` | Insert before the map. |
| `line` | `Text.of('Firework rocket')` | Add one recipe. |

`lines.addAll(index, entries)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `index` | `start + 1` | Insert below the heading. |
| `entries` | `[Text.of('Librarian'), Text.of('Cartographer')]` | Add two trading partners. |

`lines.remove(index)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `index` | `start + 2` | Remove the map from the compact list. |

## Example

```javascript
// Give paper a compact list of crafting uses.
TooltipJSEvents.itemToolTip('minecraft:paper', event => {
	// Expand the list when advanced tooltips are enabled.
	event.addAdvanced(event.stack.item, (stack, advanced, lines) => {
		let start = lines.tooltips().size()
		lines.add(Text.gold('Crafting uses'))
		lines.addAll([Text.of('Book'), Text.of('Map')])
		if (advanced) {
			// Label the expanded list and insert two more uses.
			lines.set(start, Text.aqua('Crafting and trading'))
			// Put the rocket before the map.
			lines.add(start + 2, Text.of('Firework rocket'))
			// Group the trading notes above the recipes.
			lines.addAll(start + 1, [Text.of('Librarian'), Text.of('Cartographer')])
		} else {
			// Keep only the book as a quick example.
			lines.remove(start + 2)
		}
	})
})
```

## What it does

In normal mode paper shows **Crafting uses** and **Book**. Toggle advanced tooltips with F3 + H. The heading changes to **Crafting and trading** and the list shows Librarian, Cartographer, Book, Firework rocket and Map.

`addAdvanced` runs in both modes. Use the callback’s `advanced` argument to choose the content. Recording the initial size keeps the vanilla item name and advanced item ID intact.
