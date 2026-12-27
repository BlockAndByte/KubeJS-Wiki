---
title: "Replace a matching chat message"
topic_id: core.server.decorate-chat
kind: guide
folders:
  - server_scripts
examples:
  - core.server.decorate-chat.example1
---

Change the displayed text for an exact match.

Save this in `kubejs/server_scripts/decorate-chat.js`. Start the server or reopen the world.

## Syntax

`PlayerEvents.decorateChat(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Reads the message before delivery. |

`event.setComponent(component)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `component` | `Text.of('Welcome!')` | Supplies the replacement text for a matching message. |

`Text.of(text)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `text` | `'Welcome!'` | Creates the greeting component. |

## Example

```javascript
PlayerEvents.decorateChat(event => {
  if (event.message == 'hello') event.setComponent(Text.of('Welcome!'))
})
```

For bold gold text with italics turned off, replace `Text.of('Welcome!')` with `Text.of('Welcome!').gold().bold().italic(false)`. Keep any following calls on the same component.

## What it does

In a direct chat event check, `hello` became `Welcome!` and `other` stayed unchanged. The check read the resulting message before delivery.
