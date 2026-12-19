---
title: "Resolve a translation key"
topic_id: core.server.translate-text
kind: guide
folders:
  - server_scripts
examples:
  - core.server.translate-text.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/translate-text.js`

```javascript
// Resolve a translation key.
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
				// Resolve a translation key.
				Text.join(a, b, Text.literal('C')).string,
				// Resolve a translation key.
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
				// Resolve a translation key.
				Text.translate('chat.type.text', 'Alex', 'Hi').string,
				// Resolve a translation key.
				Text.translatable('chat.type.text', 'Alex', 'Hi').string
			].join('/') +
			' END'
	)
	console.info(
		'CORE1201 components ' +
			[
				Text.keybind('key.jump').contents.name,
				// Resolve a translation key.
				Text.score('@s', 'value').contents.objective,
				Text.selector('@a').contents.pattern,
				// Resolve a translation key.
				Text.selector('@e', a).contents.pattern
			].join('/') +
			' END'
	)
	console.info('CORE1201 colors ' + [actual.join(',')].join('/') + ' END')
})
```

## What it does

The single-key forms of `Text.translate` and `Text.translatable` produced English item names. Both also accepted a chat translation key followed by a player name and message.
