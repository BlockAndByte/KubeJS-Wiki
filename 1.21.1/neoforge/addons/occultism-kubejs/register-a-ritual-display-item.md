---
title: "Register a ritual display item"
topic_id: addon.occultism-kubejs.register-a-ritual-display-item
kind: guide
addon_id: occultism-kubejs
section: Addons
folders:
  - startup_scripts
examples:
  - addon.occultism-kubejs.register-a-ritual-display-item.example1
---

Requires [Occultism KubeJS 1.21.1-neoforge-1.11.0](overview.md).

Save this in `kubejs/startup_scripts/occultism-kubejs_register-a-ritual-display-item.js`. Restart Minecraft.

## Syntax

`event.create(id, type).pentacleType(name).ritualTooltip(text)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:demo_ritual'` | Registry name for the new entry. |
| `type` | `'occultism:ritual_dummy'` | Selects the builder type. |
| `name` | `'misc'` | Name used to identify the entry. |
| `text` | `Text.of('Offer a diamond')` | Text to display. |

`pentacleType(name)` selects the pentacle model suffix. `ritualTooltip(text)` supplies the tooltip component.

## Example

```javascript
// Register a display item for a ritual.
StartupEvents.registry('item', event => {
	// Supply the item ID and the Occultism builder type.
	event.create('kubejs:demo_ritual', 'occultism:ritual_dummy')
		.pentacleType('misc')
		.ritualTooltip(Text.of('Offer a diamond'))
})
```

For bold gold text with italics turned off, replace `Text.of('Offer a diamond')` with `Text.of('Offer a diamond').gold().bold().italic(false)`. Keep any following calls on the same component.

## What it does

The ritual dummy registered as `kubejs:demo_ritual`. Registering the display item does not create a ritual recipe.
