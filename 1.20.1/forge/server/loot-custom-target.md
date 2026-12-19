---
title: "Keep a block's original loot table"
topic_id: core.server.loot-custom-target
kind: reference
folders:
  - server_scripts
---

Set customId in the addBlock callback to create a separate table under blocks/. The new table returned a diamond hoe while the original dirt table still returned dirt. The same field in addEntity put the new table under entities/.
