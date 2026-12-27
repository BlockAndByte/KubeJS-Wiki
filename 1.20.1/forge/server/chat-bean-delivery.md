---
title: "Replace the text a player sees in chat"
topic_id: core.server.chat-bean-delivery
kind: guide
folders:
  - server_scripts
examples:
  - core.server.chat-bean-delivery.example1
---

Save this in `kubejs/server_scripts/chat-bean-delivery.js`. Start the server.

## Syntax

`PlayerEvents.decorateChat(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `PlayerEvents.decorateChat` fires. |

`Text.of(value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `'Visible fruit'` | Content of the new text component. |

`Text.of('Visible fruit')` Replace the matching message with a text component.

## Example

```javascript
// Decorate chat messages before delivery.
PlayerEvents.decorateChat(event=>{
	if(event.message==='Visible seed'){
		// Replace the matching message with a text component.
		event.component=Text.of('Visible fruit')
	}
})
```

For bold gold text with italics turned off, replace `Text.of('Visible fruit')` with `Text.of('Visible fruit').gold().bold().italic(false)`. Keep any following calls on the same component.

## What it does

Setting `event.component` changed the delivered message from Visible seed to Visible fruit. The client saw only the replacement. Other messages were unchanged.
