---
title: "Read NBT into a text component"
topic_id: core.server.nbt-text
kind: guide
folders:
  - server_scripts
examples:
  - core.server.nbt-text.example1
---

Save this in `kubejs/server_scripts/nbt-text.js`. Start the server.

## Syntax

`ServerEvents.loaded(callback)`

Runs when the server finishes loading.

`Component.nbt('Tags[]', false, separator, new Source('@s'))` Read all tags as plain text with the chosen separator from the command sender.

## Example

```javascript
// Read two scoreboard tags from a temporary pig without spawning it.
ServerEvents.loaded(event => {
	// Create an unspawned pig to supply the NBT.
	const pig = event.server.overworld().createEntity('minecraft:pig')
	pig.addTag('coal')
	pig.addTag('iron')
	// Load the component factory.
	const Component = Java.loadClass('net.minecraft.network.chat.Component')
	// Load the helper that resolves a component in a command context.
	const Resolve = Java.loadClass('net.minecraft.network.chat.ComponentUtils')
	// Load the entity selector source.
	const Source = Java.loadClass('net.minecraft.network.chat.contents.EntityDataSource')
	// Load the wrapper for an optional separator.
	const Optional = Java.loadClass('java.util.Optional')
	// Join the tags with a plus sign.
	const separator = Optional.of(Text.literal(' + '))
	// Read all tags as plain text with the chosen separator from the command sender.
	const message = Component.nbt('Tags[]', false, separator, new Source('@s'))
	// Keep the server’s command permissions and select the pig as the sender.
	const context = event.server.createCommandSourceStack().withEntity(pig)
	// Resolve the message in that context with the pig as viewer and zero initial depth.
	const result = Resolve.updateForEntity(context, message, pig, 0)
	console.info(result.string)
})
```

## What it does

The server log shows the pig’s two scoreboard tags separated by ` + `. The pig never spawns. The order of the tags can vary. The path `Tags[]` selects all entries, and `false` keeps them as plain text. The server command context lets `@s` select the pig. Using the pig’s own context raised `Selector not allowed`. Keep the selector fixed when using server permissions. A separate test read two entries from command storage with the same separator and returned empty text after the list was removed.
