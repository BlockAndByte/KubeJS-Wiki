---
title: "Cancel a chat message"
topic_id: core.server.cancel-chat-message
kind: reference
folders:
  - server_scripts
---

In `PlayerEvents.chat`, read `event.message` for the raw text and `event.username` for the sender. Use `event.cancel()` to cancel the message.

## What it does

The chat handler marked the event as cancelled and skipped the next listener. Calling `event.exit()` also skipped the next listener, but left the message uncancelled.

## Related tasks

- [Change text without cancelling](decorate-chat.md)
- [Register a command with arguments](command-arguments.md)
- [Check command permissions](command-permissions.md)
