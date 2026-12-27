---
title: "Create a creative inventory tab"
topic_id: core.startup.farming-tab
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.farming-tab.example1
---

Save this in `kubejs/startup_scripts/farming-tab.js`. Restart Minecraft and open a world.

## Syntax

`StartupEvents.registry(registry, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `registry` | `'creative_mode_tab'` | Register a tab in the creative inventory. |
| `callback` | `event => { … }` | Choose an ID, label, icon and the items to display. |

`event.create(id).displayName(text).icon(drawable).content(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:farming'` | Registry name for the new entry. |
| `text` | `'Farming'` | Name shown in game for the registered entry. |
| `drawable` | `() => { … }` | Handles the drawable callback. |
| `callback` | `() => { … }` | Supplies items for the creative tab. |

## Example

```javascript
// Register a creative inventory tab for farming tools and supplies.
StartupEvents.registry('creative_mode_tab', event => {
	// Give the new tab a name and a diamond hoe icon.
	event.create('kubejs:farming')
		.displayName('Farming')
		.icon(() => Item.of('minecraft:diamond_hoe'))
		.content(() => ['minecraft:diamond_hoe', 'minecraft:wheat_seeds', 'minecraft:bone_meal'])
})
```

## What it does

The Farming tab uses a diamond hoe as its icon. Its item list contains a diamond hoe, wheat seeds and bone meal.

## Related tasks

- [Change a vanilla tab](creative-tab-visibility.md)
