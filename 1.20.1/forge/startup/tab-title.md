---
title: "Rename a creative tab"
topic_id: core.startup.tab-title
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.tab-title.example1
---

Save this in `kubejs/startup_scripts/tab-title.js`. Restart the server.

## Syntax

`StartupEvents.modifyCreativeTab(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:tools_and_utilities'` | Creative tab whose entries should change. |
| `callback` | `event => { … }` | Runs when `StartupEvents.modifyCreativeTab` fires. |

`Text.of(value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `'Useful Tools'` | Content of the new text component. |

`Text.of('Useful Tools')` Give the tab a new display name.

## Example

```javascript
// Select the tools and utilities tab and handle its content event.
StartupEvents.modifyCreativeTab('minecraft:tools_and_utilities',event=>{
	// Give the tab a new display name.
	event.displayName=Text.of('Useful Tools')
})
```

For bold gold text with italics turned off, replace `Text.of('Useful Tools')` with `Text.of('Useful Tools').gold().bold().italic(false)`. Keep any following calls on the same component.

## What it does

The tools tab reported the title Useful Tools. In a separate check, the event changed a test tab’s title to Farm and its icon to a diamond hoe.
