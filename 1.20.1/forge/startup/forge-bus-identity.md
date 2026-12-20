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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/startup_scripts/forge-bus-identity.js`

```javascript
// Pass the registry ID and registration callback.
StartupEvents.registry('item', event => {
	const regular = ForgeEvents.eventBus()
	const lifecycle = ForgeModEvents.eventBus()
	console.info(
		'CORE1201 buses ' +
			[regular != null, lifecycle != null, regular !== lifecycle].join('/') +
			' END'
	)
})
```

## What it does

`ForgeEvents.eventBus()` and `ForgeModEvents.eventBus()` returned separate bus instances during startup. Use `ForgeEvents` for gameplay events and `ForgeModEvents` for mod lifecycle callbacks. In single player, both the regular and generic consumers called the original listener before the listener added with `andThen()`.

## Issues

Calling the legacy `onForgeEvent()` inside `StartupEvents.postInit` stopped the dedicated server during startup. Register gameplay listeners with `ForgeEvents.onEvent()` in a startup script.
