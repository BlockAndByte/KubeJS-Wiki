---
title: "Check a queued block entity event"
topic_id: core.server.queued-block-event
kind: reference
folders:
  - server_scripts
---

Calling `tile.triggerEvent(7, 52)` directly returned true and the registered handler stored 52.

## Issues

On the tested basic block, `tile.sendEvent(7, 34)` left the stored value at zero after 80 server ticks. The block entity was ticking in a loaded chunk. A direct event on the block state returned false. Use the block entity's direct trigger for this server-side handler.
