---
title: "Set the speed and capacity of gardening tools"
topic_id: addon.toolsjs.set-the-speed-and-capacity-of-gardening-tools
kind: guide
addon_id: toolsjs
section: Addons
folders:
  - startup_scripts
examples:
  - addon.toolsjs.set-the-speed-and-capacity-of-gardening-tools.example1
---

Requires [ToolsJS 0.1.1](overview.md). Also requires Ex Deorum 3.12.

Save this in `kubejs/startup_scripts/toolsjs_set-the-speed-and-capacity-of-gardening-tools.js`. Restart Minecraft.

## Syntax

`event.create(id, type).breakingSpeed(speed)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:garden_crook'` | Registry name for the new entry. |
| `type` | `'exdeorum:crook'` | Selects the builder type. |
| `speed` | `7` | Speed at which the block can be broken. |

`event.create(id, type).capacity(amount)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:garden_can'` | Registry name for the new entry. |
| `type` | `'exdeorum:watering_can'` | Selects the builder type. |
| `amount` | `1234` | Maximum amount the storage can hold. |

`breakingSpeed(speed)` sets the speed on leaves. `capacity(amount)` configures a watering can.

## Example

```javascript
// Register two gardening tools with Ex Deorum installed.
StartupEvents.registry('item', event => {
	// Give the crook its ID and choose the crook builder.
	event.create('kubejs:garden_crook', 'exdeorum:crook').breakingSpeed(7)
	// Give the watering can its ID and choose the watering can builder.
	event.create('kubejs:garden_can', 'exdeorum:watering_can').capacity(1234)
})
```

## What it does

The crook reported speed seven on oak leaves and one on stone. A full can stored 1,234 units. Supply textures for the two new items.
