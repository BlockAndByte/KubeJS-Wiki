---
title: "Build a one-page tip"
topic_id: addon.auratip.tip
kind: guide
addon_id: auratip
section: Addons
folders:
  - client_scripts
examples:
  - addon.auratip.tip.example1
---

Requires [AuraTip 1.1.0-beta](https://modrinth.com/mod/auratip/version/zhA7Cizu).

`kubejs/client_scripts/auratip_tip.js`

Install OELib 0.2.4.1 for this example.

## Syntax

`tip.page(index, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `index` | `0` | Select the first page. |
| `callback` | `page => { … }` | Give the page the title Harvest. |

`Text.of(value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `'Harvest'` | Content of the new text component. |

`tip.build()`

Use `tip.build()` to inspect the result. Building the tip alone does not display it.

## Example

```javascript
// priority: 20
// Create a one-page tip during client registration.
TipEvents.register(event => {
	// Set the ID and add the first page with a title.
	const tip = event.create('example:harvest')
	// Select page zero and supply the title in a callback.
	tip.page(0, page => page.title(Text.of('Harvest')))
	// Inspect the built tip.
	const data = tip.build()
	console.info('Tip ' + data.id() + '/' + data.pages().size())
})
```

For bold gold text with italics turned off, replace `Text.of('Harvest')` with `Text.of('Harvest').gold().bold().italic(false)`. Keep any following calls on the same component.

## What it does

This builds a tip and logs its ID and page count. The example does not display the tip.
