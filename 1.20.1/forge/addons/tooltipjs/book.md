---
title: "Group icons and translated text"
summary: "Arrange ingredients side by side and translate a line with a player name."
topic_id: addon.tooltipjs.book
kind: guide
addon_id: tooltipjs
section: Addons
folders:
  - client_scripts
examples:
  - addon.tooltipjs.book.example1
---

Arrange ingredients side by side and translate a line with a player name.

Requires [TooltipJS 1.0.1](overview.md). Save the script in `kubejs/client_scripts/mods/tooltipjs/book.js`.

## Syntax

`TooltipJSEvents.gatherComponents(item, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `item` | `'minecraft:book'` | Only handle this item. |
| `callback` | `event => { … }` | Arrange the components before rendering. |

Here `ui` is the TooltipJS binding `tjs$TooltipUtil`.

`ui.string(text)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `text` | `Text.gold('Needs ')` | Turn styled text into a component. The trailing space separates the next word. |

`ui.translate(key)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `key` | `'item.minecraft.paper'` | Use the item name in the client language. |

`ui.multi(first, second)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `first` | `label` | Draw the gold label first. |
| `second` | `paper` | Draw the translated name to its right. |

`ui.itemTooltip(stack)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stack` | `Item.of('minecraft:leather')` | Use the default 10-pixel icon. |

`ui.multi(height, first, second)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `height` | `16` | Reserve 16 pixels for this row. |
| `first` | `icon` | Draw leather on the left. |
| `second` | `ui.string(Text.of(' Leather'))` | Place text next to the icon. |

`ui.translate(key, argument)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `key` | `'book.byAuthor'` | Choose the translation with an author placeholder. |
| `argument` | `Client.player.name.string` | Fill it with the local player name. |

`event.add(component)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `component` | `ui.multi(label, paper)` | Append this component to the tooltip. |

## Example

```javascript
// Put a translated item name next to a label.
TooltipJSEvents.gatherComponents('minecraft:book', event => {
	let ui = tjs$TooltipUtil
	let label = ui.string(Text.gold('Needs '))
	let paper = ui.translate('item.minecraft.paper')
	// Keep both components on the same line.
	event.add(ui.multi(label, paper))
	let icon = ui.itemTooltip(Item.of('minecraft:leather'))
	// Reserve 16 pixels for the second row.
	event.add(ui.multi(16, icon, ui.string(Text.of(' Leather'))))
	// Translate a line with the current player as its argument.
	event.add(ui.translate('book.byAuthor', Client.player.name.string))
})
```

## What it does

With English selected, the book shows **Needs Paper**, a leather icon beside **Leather**, and a byline with the local player’s name. Change the language to translate the paper name and byline. The literal strings stay in English.

`multi` places components left to right. Its default row height is 10 pixels. The leading number reserves vertical space for the whole row. It does not resize the individual icons.
