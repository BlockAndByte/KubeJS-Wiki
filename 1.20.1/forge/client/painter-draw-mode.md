---
title: "Choose where Painter draws"
topic_id: core.client.painter-draw-mode
kind: guide
folders:
  - client_scripts
examples:
  - core.client.painter-draw-mode.example1
---

Load this client script before joining the test world.

`kubejs/client_scripts/painter-draw-mode.js`

## Syntax

`Mode.ALWAYS, Mode.INGAME, Mode.GUI`

Compare the two visibility flags for each screen draw mode.

## Example

```javascript
// Choose where Painter draws.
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
		// Choose where Painter draws.
		var u = p.getUnit('u', null)
		// Choose where Painter draws.
		var v = p.getUnit('v', null)
		console.info(
			'typed ' +
				[
					p.hasAny('v'),
					// Choose where Painter draws.
					p.has('id', 8),
					p.hasNumber('v'),
					p.hasString('v'),
					// Choose where Painter draws.
					p.getString('v', 'none'),
					// Choose where Painter draws.
					p.getResourceLocation('id', null),
					// Choose where Painter draws.
					p.getResourceLocation('blank', null) == null
				].join('/')
		)
		console.info(
			'units ' +
				// Choose where Painter draws.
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

ScreenDrawMode.ALWAYS enabled both the in-game and GUI flags. INGAME enabled only the in-game flag. GUI enabled only the GUI flag. The three draw modes are `ALWAYS`, `INGAME` and `GUI`. Each name resolved back to its value.
