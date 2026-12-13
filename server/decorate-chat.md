---
layout: wiki
title: "Decorate a chat component"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
PlayerEvents.decorateChat(event => {
  event.setComponent(Text.of('[decorateChat] ' + event.getMessage()))
  console.info('decorateChat ' + event.getUsername() + ' ' + event.getMessage() + ' ' + event.getComponent().getString())
})
```

## What it does

Sets the component during decoration and reads it back with the `[decorateChat]` prefix. The original message text remains available.
