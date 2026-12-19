---
title: "Read older text component scripts"
topic_id: core.server.legacy-component
kind: guide
folders:
  - server_scripts
examples:
  - core.server.legacy-component.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/legacy-component.js`

```javascript
// Read older text component scripts.
ServerEvents.loaded(event => {
	const node = Text.of('A').append(Text.of('B').append(Text.of('C')))
	const found = []
	node.asIterable().forEach(x => found.push(x.string))
	const raw = node.rawComponent()
	const other = node.component()
	const copy = node.rawCopy()
	copy.append(Text.of('D'))
	const parsed = JSON.parse(String(node.toJson()))
	console.info(
		'CORE1201 walk ' + [found.join(','), node.string, copy.string].join('/') + ' END'
	)
	console.info(
		'CORE1201 parts ' +
			[parsed.text, parsed.extra[0].text, raw.string, other.string].join('/') +
			' END'
	)
})
```

## What it does

The deprecated methods `rawComponent()` and `component()` returned the original ABC text. Appending D to `rawCopy()` changed only the copy. KubeJS recommends using the component directly and calling `copy()` when you need a separate value.
