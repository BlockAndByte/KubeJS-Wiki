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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/text-colors.js`

```javascript
// Choose a named text color.
ServerEvents.loaded(event => {
	const a = Text.literal('A')
	const b = Text.string('B')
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
	const actual = colors.map(k => Text[k]('Sample').style.color.serialize())
	console.info(
		'CORE1201 plain ' +
			[
				Text.of('oak').string,
				Text.ofString('iron').string,
				a.string,
				b.string,
				Text.isEmpty(Text.empty()),
				Text.isEmpty(a)
			].join('/') +
			' END'
	)
	console.info(
		'CORE1201 join ' +
			[
				// Choose a named text color.
				Text.join(a, b, Text.literal('C')).string,
				// Choose a named text color.
				Text['join(net.minecraft.network.chat.MutableComponent,java.lang.Iterable)'](
					Text.literal('-'),
					[a, b]
				).string
			].join('/') +
			' END'
	)
	console.info(
		'CORE1201 translate ' +
			[
				Text.translate('item.minecraft.diamond_hoe').string,
				Text.translatable('item.minecraft.stick').string,
				// Choose a named text color.
				Text.translate('chat.type.text', 'Alex', 'Hi').string,
				// Choose a named text color.
				Text.translatable('chat.type.text', 'Alex', 'Hi').string
			].join('/') +
			' END'
	)
	console.info(
		'CORE1201 components ' +
			[
				Text.keybind('key.jump').contents.name,
				// Choose a named text color.
				Text.score('@s', 'value').contents.objective,
				Text.selector('@a').contents.pattern,
				// Choose a named text color.
				Text.selector('@e', a).contents.pattern
			].join('/') +
			' END'
	)
	console.info('CORE1201 colors ' + [actual.join(',')].join('/') + ' END')
})
```

## What it does

The following helpers set the expected named colors on text components. Calling `color('gold')` serialized the color as `#FFAA00`, matching Minecraft’s gold value.

`black`, `darkBlue`, `darkGreen`, `darkAqua`, `darkRed`, `darkPurple`, `gold`, `gray`, `darkGray`, `blue`, `green`, `aqua`, `red`, `lightPurple`, `yellow` and `white`. Use a helper such as `Text.gold('Sample')`. The check inspected the style name.
