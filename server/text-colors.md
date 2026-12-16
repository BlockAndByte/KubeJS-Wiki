---
layout: wiki
title: "Read Minecraft text colors"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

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
		'text-colors ' + labels.map(label => label.getStyle().getColor().serialize()).join(', ')
	)
})
```

## What it does

Builds a component with each of the 16 named color helpers and reads the serialized color from its style. For example, `darkBlue` produced `dark_blue`.
