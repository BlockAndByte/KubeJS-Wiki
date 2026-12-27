---
title: Set a font
topic_id: core.server.text-font
kind: guide
folders:
  - server_scripts
examples:
  - core.server.text-font.example
section: Server scripts
related:
  - core.server.text-icons-boolean
  - core.server.text-click-copy
  - core.server.text-insertion
  - core.server.text-click-suggest
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`Text.of(value).font(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `'Diamond'` | Content of the new text component. |
| `id` | `'minecraft:uniform'` | Identifies the entry. |

`.font(id)` selects a font by its resource ID. The example reads the selection from `style.font`.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info('text-font ' + Text.of('Diamond').font('minecraft:uniform').style.font)
})
```

For bold gold text with italics turned off, replace `Text.of('Diamond')` with `Text.of('Diamond').gold().bold().italic(false)`. Keep any following calls on the same component.

## What it does

Assigns the `minecraft:uniform` font to the text and reads the font ID from the style.
