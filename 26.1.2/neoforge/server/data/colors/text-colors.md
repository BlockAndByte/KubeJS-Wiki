---
title: Read Minecraft text colors
topic_id: core.server.text-colors
kind: guide
folders:
  - server_scripts
examples:
  - core.server.text-colors.example
section: Server scripts
related:
  - core.server.text-format-get-rgb
  - core.server.text-format-get-argb
  - core.server.text-format-firework
  - core.server.text-color-map
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`Text.darkBlue(text)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `text` | `'darkBlue'` | Text to display. |

`Text.darkBlue(text)` builds a colored component. Check the serialized style to see the Minecraft name for each helper.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Set the initial labels value.
	const labels = [
		Text.black('black'),
		Text.darkBlue('darkBlue'),
		Text.darkGreen('darkGreen'),
		Text.darkAqua('darkAqua'),
		Text.darkRed('darkRed'),
		Text.darkPurple('darkPurple'),
		Text.gold('gold'),
		Text.gray('gray'),
		Text.darkGray('darkGray'),
		Text.blue('blue'),
		Text.green('green'),
		Text.aqua('aqua'),
		Text.red('red'),
		Text.lightPurple('lightPurple'),
		Text.yellow('yellow'),
		Text.white('white')
	]
	console.info(
		'text-colors ' + labels.map(label => label.style.color.serialize()).join(', ')
	)
})
```

## What it does

Builds a component with each of the 16 named color helpers and reads the serialized color from its style. For example, `darkBlue` produced `dark_blue`.
