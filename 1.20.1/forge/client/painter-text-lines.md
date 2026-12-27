---
title: "Move a multiline label"
topic_id: core.client.painter-text-lines
kind: guide
folders:
  - client_scripts
examples:
  - core.client.painter-text-lines.example1
---

> Use an isolated test world.

Load this client script before joining the test world.

`kubejs/client_scripts/painter-text-lines.js`

Run this example separately from other Painter examples. `Painter.clear()` removes their objects too. A later lookup by another tick handler can then return `null`.

## Syntax

`textLines, moveX, moveY`

Supply an array of strings and the horizontal and vertical offsets. Compare the two updates to `label`.

## Example

```javascript
// Move a multiline label.
let t = 0
// Run the drawing check at the specified client tick.
ClientEvents.tick(event => {
	t++
	if (t === 30) {
		Painter.paint({
			tools: {
				type: 'screen_group',
				scale: 2,
				paddingW: 3,
				paddingH: 4,
				children: {
					hoe: {
						type: 'item',
						item: 'minecraft:diamond_hoe',
						customText: 'Tool',
						rotation: 45,
						overlay: false
					}
				}
			},
			label: {
				type: 'text',
				textLines: ['Tools', 'Ready'],
				x: 5,
				y: 7,
				shadow: false,
				scale: 2,
				centered: true,
				lineSpacing: 4
			},
			border: {
				type: 'rectangle',
				w: 15,
				h: 6,
				alignX: 'right',
				alignY: 'bottom',
				draw: 'gui'
			},
			rule: {
				type: 'line',
				x2: 9,
				y2: 12,
				size: 3,
				length: 15,
				rotation: 12,
				offset: 2
			}
		})
	}
	if (t === 43)
		console.info('before ' + Painter.getObject('label').text.length)
	if (t === 45)
		Painter.paint({ label: { moveX: 2, moveY: -1 }, border: { expandW: 4, expandH: 3 } })
	if (t === 65) {
		var n = v => v.getInt(Painter)
		var g = Painter.getObject('tools')
		var i = g.storage.getObject('hoe')
		var a = Painter.getObject('label')
		var r = Painter.getObject('border')
		var l = Painter.getObject('rule')
		console.info(
			'group ' +
				[
					n(g.scaleX),
					n(g.scaleY),
					n(g.paddingW),
					n(g.paddingH),
					g.storage.getObjects().size(),
					i.itemStack.id,
					i.customText,
					n(i.rotation),
					n(i.overlay)
				].join('/')
		)
		console.info(
			'label ' +
				[
					a.text.length,
					n(a.x),
					n(a.y),
					n(a.shadow),
					n(a.scale),
					n(a.centered),
					n(a.lineSpacing)
				].join('/')
		)
		console.info(
			'box ' +
				[n(r.w), n(r.h), r.alignX, r.alignY, r.draw].join('/').toLowerCase()
		)
		console.info(
			'line ' +
				[n(l.x2), n(l.y2), n(l.size), n(l.length), n(l.rotation), n(l.offset)].join(
					'/'
				)
		)
		Painter.paint({ label: { textLines: ['Tools', 'Ready'], moveX: 1 } })
	}
	if (t === 80) {
		console.info('restored ' + Painter.getObject('label').text.length)
		Painter.clear()
	}
})
```

### Example with optional settings

At 854 × 480 the centered label extended beyond the left edge, and the two lines overlapped. In the `tools` group add `x: 26, y: 20`. In `label`, use `x: 64, y: 42, scale: 2, centered: true, lineSpacing: 12`. The rotated hoe and both lines were fully visible with these settings.

## What it does

The label moved from (5, 7) to (7, 6) with `moveX: 2` and `moveY: -1`. Centering, scale, shadow and line spacing stayed unchanged.

## Issues

> A position-only update replaced the two text entries with a single entry. Include `textLines: ['Tools', 'Ready']` in the movement update to keep both lines.
