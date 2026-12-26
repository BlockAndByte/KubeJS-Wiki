---
title: "Create a creative inventory tab"
topic_id: core.startup.create-tab
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.create-tab.example1
---

Save this in `kubejs/startup_scripts/create-tab.js`. Restart the server.

## Syntax

`event.create(id).displayName(text).icon(drawable).content(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'farmer'` | Registry name for the new entry. |
| `text` | `'Farmer'` | Name shown in game for the registered entry. |
| `drawable` | `() => { … }` | Handles the drawable callback. |
| `callback` | `restricted => { … }` | Supplies items for the creative tab. |

`.content(callback)` supplies the tab entries. The callback can use the restricted-items flag.

## Example

```javascript
// Select the creative tab registry and supply its callback.
StartupEvents.registry('creative_mode_tab', event => {
	// Register the Farmer tab.
	event.create('farmer').displayName('Farmer')
		.icon(() => Item.of('minecraft:diamond_hoe'))
		.content(restricted => restricted ? ['minecraft:carrot', 'minecraft:potato'] : ['minecraft:carrot'])
})
```

## What it does

The Farmer tab uses a diamond hoe icon. Its content callback returns a carrot when restricted items are hidden and adds a potato when they are shown. This controls the entries in this tab only.
