---
title: "Read a Painter value or expression"
topic_id: core.client.painter-unit-default
kind: guide
folders:
  - client_scripts
examples:
  - core.client.painter-unit-default.example1
---

Load this client script before joining the test world.

`kubejs/client_scripts/painter-unit-default.js`

## Syntax

`p.getUnit(key, fallback)`

Supply a property name and the unit to return if it is missing.

## Example

```javascript
// Read a Painter value or expression.
let t = 0
// Run the drawing check at the specified client tick.
ClientEvents.tick(event => {
	if (++t === 22) {
		var Props = Java.loadClass(
			'dev.latvian.mods.kubejs.client.painter.PainterObjectProperties'
		)
		var Mode = Java.loadClass(
			'dev.latvian.mods.kubejs.client.painter.screen.ScreenDrawMode'
		)
		var p = new Props(
			NBT.compoundTag({ id: ' minecraft:oak_log ', u: '2 * 7', v: 5, blank: '  ' })
		)
		// Read a Painter value or expression.
		var u = p.getUnit('u', null)
		// Read a Painter value or expression.
		var v = p.getUnit('v', null)
		console.info(
			'typed ' +
				[
					p.hasAny('v'),
					// Read a Painter value or expression.
					p.has('id', 8),
					p.hasNumber('v'),
					p.hasString('v'),
					// Read a Painter value or expression.
					p.getString('v', 'none'),
					// Read a Painter value or expression.
					p.getResourceLocation('id', null),
					// Read a Painter value or expression.
					p.getResourceLocation('blank', null) == null
				].join('/')
		)
		console.info(
			'units ' +
				// Read a Painter value or expression.
				[u.getInt(Painter), v.getInt(Painter), p.getUnit('missing', u) === u].join(
					'/'
				)
		)
		console.info(
			'modes ' +
				[Mode.ALWAYS, Mode.INGAME, Mode.GUI]
					.map(m => [m.ingame(), m.gui()].join('/'))
					.join(',')
		)
	}
})
```

## What it does

PainterObjectProperties.getUnit evaluated the expression `2 * 7` as 14 and read a numeric value of 5 directly. A missing key returned the supplied fallback unit.
