---
title: "Set the window title"
topic_id: core.client.window-title
kind: guide
folders:
  - client_scripts
examples:
  - core.client.window-title.example1
---

Save this in `kubejs/client_scripts/window-title.js`. Restart Minecraft.

```javascript
// Count ticks with an active player and level.
let ticks=0
// Check the title once after entering the world.
ClientEvents.tick(event=>{
	if(!Client.player || !Client.level)return
	ticks++
	if(ticks===60){
		// Read the KubeJS client settings.
		var config=Java.loadClass('dev.latvian.mods.kubejs.client.ClientProperties').get()
		// Save the original title.
		var saved=config.title
		// Set a title with extra spaces.
		Client.title='  Orchard Notes  '
		// Read the trimmed value.
		var label=config.title
		// Restore the previous title.
		Client.title=saved
		console.info('CORE1201 setting '+[label,config.title===saved].join('/')+' END')
	}
})
```

## What it does

After 60 ticks with a player and level, the script sets a temporary title, reads the saved text and restores the previous setting immediately. The client trimmed the spaces from Orchard Notes. The result appears in the client log. This checks the title setting only.
