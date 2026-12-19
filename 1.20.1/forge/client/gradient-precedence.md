---
title: "Combine gradient colors"
topic_id: core.client.gradient-precedence
kind: guide
folders:
  - client_scripts
examples:
  - core.client.gradient-precedence.example1
---

> Use an isolated test world.

Load this client script before joining the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/client_scripts/gradient-precedence.js`

```javascript
// Combine gradient colors.
let t = 0
ClientEvents.tick(event => {
	t++
	if (t === 30) {
		Painter.paint({
			g: {
				type: 'gradient',
				w: 18,
				h: 12,
				colorT: 'red',
				colorB: 'blue',
				colorR: 'white',
				draw: 'gui',
				u0: 1,
				v0: 2,
				u1: 7,
				v1: 8
			},
			r: {
				type: 'rectangle',
				w: 10,
				h: 12,
				texture: 'minecraft:textures/block/stone.png',
				color: 'blue',
				u0: 0,
				v0: 0,
				u1: 1,
				v1: 1,
				draw: 'gui'
			},
			s: {
				type: 'atlas_texture',
				atlas: 'minecraft:textures/atlas/blocks.png',
				texture: 'minecraft:item/diamond_hoe',
				color: 'white',
				draw: 'gui'
			}
		})
	}
	if (t === 45) {
		var g = Painter.getObject('g')
		var r = Painter.getObject('r')
		var s = Painter.getObject('s')
		var n = v => v.getInt(Painter)
		console.info(
			'CORE1201 edges ' +
				[
					n(g.colorTL) !== n(g.colorBL),
					n(g.colorBL) === n(r.color),
					n(g.colorTR) === n(g.colorBR),
					n(g.colorTR) === n(s.color)
				].join('/') +
				' END'
		)
		console.info(
			'CORE1201 uv ' +
				[n(g.u0), n(g.v0), n(g.u1), n(g.v1), r.texture, n(r.u0), n(r.v1)].join('/') +
				' END'
		)
		console.info('CORE1201 atlas ' + [s.atlas, s.texture].join('/') + ' END')
		Painter.paint({ g: { color: 'blue', colorTL: 'red' } })
	}
	if (t === 65) {
		var h = Painter.getObject('g')
		console.info(
			'CORE1201 uniform ' +
				[h.colorTL, h.colorTR, h.colorBL, h.colorBR].every(
					unit =>
						unit.getInt(Painter) === Painter.getObject('r').color.getInt(Painter)
				) +
				' END'
		)
		Painter.clear()
	}
})
```

## What it does

The right edge setting overrode the right corners of a red-top and blue-bottom gradient. A later update with `color: 'blue'` and `colorTL: 'red'` left all four corners blue. This checks the stored color values.
