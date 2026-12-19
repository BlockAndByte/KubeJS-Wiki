---
title: "Control chest menu click order"
topic_id: core.server.menu-dispatch
kind: reference
folders:
  - server_scripts
---

`slot.clicked(type, button, callback, autoHandle)` processes matching callbacks in registration order. With `false`, another handler can run. Pass `true` or call `event.setHandled()` inside the callback to stop processing. Unhandled clicks reach `menu.anyClicked`. An index outside the slot array is ignored. These results come from dispatching clicks directly to a menu.
