---
title: "Join text components"
topic_id: core.server.join-text
kind: guide
folders:
  - server_scripts
examples:
  - core.server.join-text.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/join-text.js`

```javascript
// Join text components.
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
				// Join text components.
				Text.join(a, b, Text.literal('C')).string,
				// Join text components.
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
				// Join text components.
				Text.translate('chat.type.text', 'Alex', 'Hi').string,
				// Join text components.
				Text.translatable('chat.type.text', 'Alex', 'Hi').string
			].join('/') +
			' END'
	)
	console.info(
		'CORE1201 components ' +
			[
				Text.keybind('key.jump').contents.name,
				// Join text components.
				Text.score('@s', 'value').contents.objective,
				Text.selector('@a').contents.pattern,
				// Join text components.
				Text.selector('@e', a).contents.pattern
			].join('/') +
			' END'
	)
	console.info('CORE1201 colors ' + [actual.join(',')].join('/') + ' END')
})
```

## What it does

Calling `Text.join` with three components joined their contents directly. Using a dash as the separator produced A-B. With no arguments, `Text.join()` produced empty text. Passing one component kept its text unchanged. Minecraft’s `FormattedText.composite` accepted separate components or a Java list and kept the supplied order. The Minecraft method `Component.nullToEmpty` produced an empty component for `null` and preserved the contents of a supplied string. `FormattedText.of` accepted a string by itself or a string and a base style. The styled text retained its red color during traversal. The Minecraft component factories kept the jump translation key, the points objective and the all-players selector.

## Issues

A separator and JavaScript array matched two overloads. The explicit form `Text['join(net.minecraft.network.chat.MutableComponent,java.lang.Iterable)'](Text.literal('-'), [a,b])` selected the separator version.
