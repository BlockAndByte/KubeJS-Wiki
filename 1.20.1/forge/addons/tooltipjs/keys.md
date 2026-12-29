---
title: "Read key bindings and modifiers"
summary: "Show the configured jump key and the current Shift, Ctrl and Alt states on a feather."
topic_id: addon.tooltipjs.keys
kind: guide
addon_id: tooltipjs
section: Addons
folders:
  - client_scripts
examples:
  - addon.tooltipjs.keys.example1
---

Show the configured jump key and the current Shift, Ctrl and Alt states on a feather.

Requires [TooltipJS 1.0.1](overview.md). Save the script in `kubejs/client_scripts/mods/tooltipjs/keys.js`.

## Syntax

`TooltipJSEvents.itemToolTip(item, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `item` | `'minecraft:feather'` | Only handle this item. |
| `callback` | `event => { … }` | Edit the text lines. |

Here `keys` is `tjs$KeyMappingUtil`, `key` is `Client.options.keyJump`, and `lines` is `event.tooltipWrapper`.

`keys.getKeyMappingName(binding)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `binding` | `key` | Read the display name of the assigned key. |

`keys.isCommonKeyPressed(binding)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `binding` | `key` | Check the physical key. |

`keys.isModifierPressed(binding)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `binding` | `key` | Check whether the modifier requirement matches. |

`keys.isKeyMappingPressed(binding)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `binding` | `key` | Check the key and its modifier together. |

`event.isPress(binding)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `binding` | `key` | Check the binding from inside the tooltip event. |

`lines.add(line)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `line` | `Text.aqua('Jump held')` | Append the confirmation while the binding is active. |

## Example

```javascript
// Read the player's jump binding while inspecting a feather.
TooltipJSEvents.itemToolTip('minecraft:feather', event => {
	let key = Client.options.keyJump
	let keys = tjs$KeyMappingUtil
	let lines = event.tooltipWrapper
	lines.add(Text.gold('Jump key ' + keys.getKeyMappingName(key)))
	lines.add(Text.of('Shift ' + event.isShift() + ' Ctrl ' + event.isCtrl() + ' Alt ' + event.isAlt()))
	lines.add(Text.of('Key down ' + keys.isCommonKeyPressed(key)))
	lines.add(Text.of('Modifier matches ' + keys.isModifierPressed(key)))
	lines.add(Text.of('Binding active ' + keys.isKeyMappingPressed(key)))
	if (event.isPress(key)) lines.add(Text.aqua('Jump held'))
})
```

## What it does

With the default jump binding, a feather shows **Jump key Space**. Holding Space adds **Jump held**. `event.isShift()`, `event.isCtrl()` and `event.isAlt()` report the individual modifier states.

The default jump binding requires no modifier. Its modifier check returned true even with Space released. Use `event.isPress(key)` or `keys.isKeyMappingPressed(key)` when the key itself must be down.
