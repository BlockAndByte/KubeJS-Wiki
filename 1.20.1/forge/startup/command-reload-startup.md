---
title: "Reload startup code"
topic_id: core.startup.command-reload-startup
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.command-reload-startup.example1
---

Save the following script before starting Minecraft. Restart after changing startup scripts.

`kubejs/startup_scripts/command-reload-startup.js`

## Syntax

`/kjs reload startup_scripts` reruns top-level code. Restart Minecraft to repeat startup registration.

## Example

```javascript
// Reload startup code.
global.startupCounter = (global.startupCounter || 0) + 1
// Count initialization separately.
StartupEvents.init(event => {
	global.lifecycleCounter = (global.lifecycleCounter || 0) + 1
})
// The ID selects the registry. The function adds entries to it.
StartupEvents.registry('item', event => {
	global.registrations = (global.registrations || 0) + 1
	// Register the sample hammer.
	event.create('small_hammer')
})
```

### Example with optional settings

Replace `event.create('small_hammer')` with the following expression. Keep the rest of the chain in place.

`event.create('small_hammer').rarity('rare').fireResistant().glow(true).maxStackSize(8)`

- `.rarity('rare')` Uses the rare item name color.
- `.fireResistant()` Protects the dropped item from fire.
- `.glow(true)` Adds an enchantment glint.
- `.maxStackSize(8)` Limits a stack to eight items.

## What it does

`/kjs reload startup_scripts` ran the top-level code a second time. `StartupEvents.init` and the item registry callback each stayed at one execution. The registered item was still available. Restart Minecraft to run startup registration again.
