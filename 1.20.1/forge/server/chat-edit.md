---
title: "Change a chat message before delivery"
topic_id: core.server.chat-edit
kind: reference
folders:
  - server_scripts
---

During decoration, `event.setMessage(Text.of('First edit'))` changed the text read back from the event. Calling `event.setComponent(Text.of('Second edit'))` replaced it again. The subsequent chat handler received Second edit.

## Issues

Despite the event type listed in the declaration, `PlayerEvents.chat` received an object without a setMessage method. Use `PlayerEvents.decorateChat` to edit the text.
