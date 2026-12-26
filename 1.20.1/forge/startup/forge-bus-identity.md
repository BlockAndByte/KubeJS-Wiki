---
title: "Distinguish the two Forge event buses"
topic_id: core.startup.forge-bus-identity
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.forge-bus-identity.example1
---

Save the following script before starting Minecraft. Restart after changing startup scripts.

`kubejs/startup_scripts/forge-bus-identity.js`

## Syntax

`ForgeEvents.eventBus()`

`ForgeModEvents.eventBus()`

`ForgeEvents.eventBus()` returns the regular event bus. Compare it with the mod lifecycle bus.

## Example

```javascript
// The ID selects the registry. The function adds entries to it.
StartupEvents.registry('item', event => {
	// Read the runtime event bus.
	const regular = ForgeEvents.eventBus()
	// Compare the mod lifecycle bus.
	const lifecycle = ForgeModEvents.eventBus()
	console.info(
		'buses ' +
			[regular != null, lifecycle != null, regular !== lifecycle].join('/')
	)
})
```

## What it does

`ForgeEvents.eventBus()` and `ForgeModEvents.eventBus()` returned separate bus instances during startup. Use `ForgeEvents` for gameplay events and `ForgeModEvents` for mod lifecycle callbacks. In single player, both the regular and generic consumers called the original listener before the listener added with `andThen()`.

## Issues

> Calling the legacy `onForgeEvent()` inside `StartupEvents.postInit` stopped the dedicated server during startup. Register gameplay listeners with `ForgeEvents.onEvent()` in a startup script.
