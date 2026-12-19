---
title: "Check the creative tab permission flag"
topic_id: core.startup.creative-tab-restrictions
kind: reference
folders:
  - startup_scripts
---

Inside `StartupEvents.modifyCreativeTab`, `event.tab` matched the Combat tab returned by `Utils.findCreativeTab('minecraft:combat')`. `event.showRestrictedItems` was true when rebuilding with restricted items enabled and false on the next rebuild with them disabled.
