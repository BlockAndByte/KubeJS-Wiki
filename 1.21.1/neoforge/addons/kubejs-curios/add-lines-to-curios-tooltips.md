---
title: "Add lines to Curios tooltips"
topic_id: addon.kubejs-curios.add-lines-to-curios-tooltips
kind: guide
addon_id: kubejs-curios
section: Addons
folders:
  - startup_scripts
examples:
  - addon.kubejs-curios.add-lines-to-curios-tooltips.example1
---

Requires [KubeJSCurios 2.0.0](overview.md).

Save this in `kubejs/startup_scripts/kubejs-curios_add-lines-to-curios-tooltips.js`. Restart Minecraft.

## Syntax

`CurioCapability.create().modifySlotsTooltip(callback).modifyAttributesTooltip(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `modifySlotsTooltip.callback` | `lines => { … }` | Changes the slot information shown in the tooltip. |
| `modifyAttributesTooltip.callback` | `lines => { … }` | Changes the attribute information shown in the tooltip. |

`modifySlotsTooltip(callback)` and `modifyAttributesTooltip(callback)` each receive a list. Return that list after adding text.

## Example

```javascript
// Customize the two Curios tooltip lists independently.
ItemEvents.modification(event => {
	// Select diamonds and configure their capability.
	event.modify('minecraft:diamond', item => {
		// Append text without removing existing lines.
		const rules = CurioCapability.create()
			.modifySlotsTooltip(lines => {
				lines.add(Text.of('Ring gem'))
				return lines
			})
			.modifyAttributesTooltip(lines => {
				lines.add(Text.of('Diamond accessory'))
				return lines
			})
		item.setCurioCapability(rules)
	})
})
```

For bold gold text with italics turned off, replace `Text.of('Ring gem')` with `Text.of('Ring gem').gold().bold().italic(false)`. Keep any following calls on the same component.

## What it does

With mutable input lists, the slot callback retained the original line and appended “Ring gem”. The empty attribute list gained “Diamond accessory”. These checks inspected the returned text without checking the rendered tooltip.
