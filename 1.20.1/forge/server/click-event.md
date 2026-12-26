---
title: "Build a text click event"
topic_id: core.server.click-event
kind: guide
folders:
  - server_scripts
examples:
  - core.server.click-event.example1
---

Save this in `kubejs/server_scripts/click-event.js`. Start the server.

## Syntax

`Text.clickEventOf(value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `{action:'suggest_command',value:'/help'}` | Click action and the value it should receive. |

`Text.clickEventOf(value)` converts an action description or URL into click metadata.

## Example

```javascript
// Prepare text when the server loads.
ServerEvents.loaded(event => {
	// Suggest the help command on click.
	const a=Text.clickEventOf({action:'suggest_command',value:'/help'})
	// Create an action to copy the diamond ID.
	const b=Text.clickEventOf('copy_to_clipboard:minecraft:diamond')
	// Create an action to open the Minecraft website.
	const c=Text.clickEventOf('https://minecraft.net/')
	// Attach the suggestion to Help and append punctuation.
	const d=Text.of({text:'Help',click:a,extra:['!']})
})
```

## What it does

The object form attached a command suggestion to the text Help! The clipboard string kept the item ID including its colon. The HTTPS address became an open-URL action. These lines create components without sending them to a player.
