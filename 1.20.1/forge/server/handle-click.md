---
title: "Stop fallback click handling"
topic_id: core.server.handle-click
kind: reference
folders:
  - server_scripts
---

Calling `setHandled()` inside a slot handler kept the click from reaching `gui.anyClicked`. An unhandled neighboring slot reached the fallback once. Resetting the handlers prevented the prior callback from running.
