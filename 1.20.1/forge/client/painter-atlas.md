---
title: "Select an atlas texture"
topic_id: core.client.painter-atlas
kind: guide
folders:
  - client_scripts
examples:
  - core.client.painter-atlas.example1
---

> Use an isolated test world.

Load this client script before joining the test world.

`kubejs/client_scripts/painter-atlas.js`

Run this example separately from other Painter examples. `Painter.clear()` removes their objects too. A later lookup by another tick handler can then return `null`.

## Syntax

`type: "atlas_texture"`

Supply the atlas PNG in `atlas` and the sprite identifier in `texture`. Inspect object `s`.

## Example

```javascript
// Select an atlas texture.
let t = 0
// Run the drawing check at the specified client tick.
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
			'edges ' +
				[
					n(g.colorTL) !== n(g.colorBL),
					n(g.colorBL) === n(r.color),
					n(g.colorTR) === n(g.colorBR),
					n(g.colorTR) === n(s.color)
				].join('/')
		)
		console.info(
			'uv ' +
				[n(g.u0), n(g.v0), n(g.u1), n(g.v1), r.texture, n(r.u0), n(r.v1)].join('/')
		)
		console.info('atlas ' + [s.atlas, s.texture].join('/'))
		Painter.paint({ g: { color: 'blue', colorTL: 'red' } })
	}
	if (t === 65) {
		var h = Painter.getObject('g')
		console.info(
			'uniform ' +
				[h.colorTL, h.colorTR, h.colorBL, h.colorBR].every(
					unit =>
						unit.getInt(Painter) === Painter.getObject('r').color.getInt(Painter)
				)
		)
		Painter.clear()
	}
})
```

## What it does

The atlas texture object kept `minecraft:textures/atlas/blocks.png` as its atlas and `minecraft:item/diamond_hoe` as its sprite. These are the stored resource references.
