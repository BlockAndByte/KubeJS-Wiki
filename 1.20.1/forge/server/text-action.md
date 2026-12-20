---
title: "Attach a click action"
topic_id: core.server.text-action
kind: guide
folders:
  - server_scripts
examples:
  - core.server.text-action.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/text-action.js`

```javascript
// Attach a click action.
ServerEvents.loaded(event => {
	const msg = Text.literal('Hello')
		.bold()
		.italic()
		.underlined()
		.strikethrough()
		.obfuscated()
	const active = msg.style
	const off = msg
		.bold(false)
		.italic(false)
		.underlined(false)
		.strikethrough(false)
		.obfuscated(false).style
	const label = Text.of('Hi').font('minecraft:uniform').insertion('insert').hover('note')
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
	const same = colors.every(
		k =>
			Text.of('name')[k]().style.color.serialize() ===
			Text[k]('name').style.color.serialize()
	)
	function action(c) {
		return c.style.clickEvent.action.name()
	}
	console.info(
		'CORE1201 styles ' +
			[
				active.isBold(),
				active.isItalic(),
				active.isUnderlined(),
				active.isStrikethrough(),
				active.isObfuscated()
			].join('/') +
			' END'
	)
	console.info(
		'CORE1201 clear ' +
			[
				off.isBold(),
				off.isItalic(),
				off.isUnderlined(),
				off.isStrikethrough(),
				off.isObfuscated()
			].join('/') +
			' END'
	)
	console.info(
		'CORE1201 extra ' +
			[
				label.style.font,
				label.style.insertion,
				label.style.hoverEvent.action.name,
				label.hasStyle(),
				label.hasSiblings()
			].join('/') +
			' END'
	)
	console.info(
		'CORE1201 colors ' +
			[same, Text.of('abc').red().noColor().style.color == null].join('/') +
			' END'
	)
	console.info(
		'CORE1201 click ' +
			[
				action(Text.of('a').clickRunCommand('/list')),
				action(Text.of('b').clickSuggestCommand('/list')),
				action(Text.of('c').clickCopy('ok')),
				action(Text.of('d').clickChangePage('2')),
				action(Text.of('e').clickOpenUrl('https://kubejs.com/')),
				action(Text.of('f').clickOpenFile('readme.txt'))
			].join('/') +
			' END'
	)
})
```

## What it does

The helpers `clickRunCommand`, `clickSuggestCommand`, `clickCopy`, `clickChangePage`, `clickOpenUrl` and `clickOpenFile` produced the corresponding click metadata. The check inspected the stored actions only. Passing a suggestion to `click()` preserved the action and the text `/help`.
