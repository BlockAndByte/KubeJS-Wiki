---
title: "Choose a named text color"
topic_id: core.server.text-colors
kind: guide
folders:
  - server_scripts
examples:
  - core.server.text-colors.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/text-colors.js`

## Syntax

`Text[colorName](text)` selects a named color helper. The example reads its serialized color.

## Example

```javascript
// Choose a named text color.
ServerEvents.loaded(event => {
	// Start with literal A.
	const a = Text.literal('A')
	// Build the second component.
	const b = Text.string('B')
	// List the named color helpers.
	const colors = [
		'black',
		'darkBlue',
		'darkGreen',
		'darkAqua',
		'darkRed',
		'darkPurple',
		'gold',
		'gray',
		'darkGray',
		'blue',
		'green',
		'aqua',
		'red',
		'lightPurple',
		'yellow',
		'white'
	]
	// Read each serialized color.
	const actual = colors.map(k => Text[k]('Sample').style.color.serialize())
	console.info(
		'plain ' +
			[
				Text.of('oak').string,
				Text.ofString('iron').string,
				a.string,
				b.string,
				Text.isEmpty(Text.empty()),
				Text.isEmpty(a)
			].join('/')
	)
	console.info(
		'join ' +
			[
				// Choose a named text color.
				Text.join(a, b, Text.literal('C')).string,
				// Choose a named text color.
				Text['join(net.minecraft.network.chat.MutableComponent,java.lang.Iterable)'](
					Text.literal('-'),
					[a, b]
				).string
			].join('/')
	)
	console.info(
		'translate ' +
			[
				Text.translate('item.minecraft.diamond_hoe').string,
				Text.translatable('item.minecraft.stick').string,
				// Choose a named text color.
				Text.translate('chat.type.text', 'Alex', 'Hi').string,
				// Choose a named text color.
				Text.translatable('chat.type.text', 'Alex', 'Hi').string
			].join('/')
	)
	console.info(
		'components ' +
			[
				Text.keybind('key.jump').contents.name,
				// Choose a named text color.
				Text.score('@s', 'value').contents.objective,
				Text.selector('@a').contents.pattern,
				// Choose a named text color.
				Text.selector('@e', a).contents.pattern
			].join('/')
	)
	console.info('colors ' + [actual.join(',')].join('/'))
})
```

## What it does

The following helpers set the expected named colors on text components. Calling `color('gold')` serialized the color as `#FFAA00`, matching Minecraft’s gold value.

`black`, `darkBlue`, `darkGreen`, `darkAqua`, `darkRed`, `darkPurple`, `gold`, `gray`, `darkGray`, `blue`, `green`, `aqua`, `red`, `lightPurple`, `yellow` and `white`. Use a helper such as `Text.gold('Sample')`. The check inspected the style name.
