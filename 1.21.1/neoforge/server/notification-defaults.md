---
title: "Check notification defaults"
topic_id: core.server.notification-defaults
kind: reference
folders:
  - server_scripts
---

Load `NotificationToastData` with `Java.loadClass("dev.latvian.mods.kubejs.util.NotificationToastData")`. A notification built with `NotificationToastData.ofText` had a five-second duration, no icon, a default icon size of 16 and no text shadow. Its optional color fields were empty. `ofTitle` placed the message on a new line below the title. Passing a null message kept the title alone.
