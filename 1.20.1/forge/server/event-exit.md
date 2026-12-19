---
title: "Exit a command handler"
topic_id: core.server.event-exit
kind: reference
folders:
  - server_scripts
---

Both `event.exit()` and `event.exit('Exit')` skipped the rest of the handler. The underlying time commands still changed the clock.
