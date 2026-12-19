---
title: "Register a menu screen factory"
topic_id: core.startup.menu-screen
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.menu-screen.example1
---

Save the following script before starting Minecraft. Restart after changing startup scripts.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/startup_scripts/menu-screen.js`

```javascript
// Pass the registry ID and registration callback.
StartupEvents.registry('menu', event => {
	const Type = Java.loadClass('net.minecraft.world.inventory.MenuType')
	const Flags = Java.loadClass('net.minecraft.world.flag.FeatureFlags')
	// Register a menu screen factory.
	event.createCustom('audit_box', () => {
		// Register a menu screen factory.
		global.menuProbe = new Type(
			// Pass the entry ID and builder type.
			(id, inv) => Type.GENERIC_9x1.create(id, inv),
			Flags.VANILLA_SET
		)
		return global.menuProbe
	})
})
ClientEvents.init(event => {
	const Chest = Java.loadClass('net.minecraft.client.gui.screens.inventory.ContainerScreen')
	// Register a menu screen factory.
	event.registerMenuScreen(global.menuProbe, (menu, inv, title) => {
		console.info('CORE1201 provider ' + menu.containerId + '/' + title.string + ' END')
		// Register a menu screen factory.
		return new Chest(menu, inv, title)
	})
})
```

## What it does

The client used `event.registerMenuScreen()` for a custom menu type backed by a single-row chest. The factory received menu ID 37 and the title Audit chest. Its screen exposed 45 slots including the player's inventory. This check created the screen locally.
