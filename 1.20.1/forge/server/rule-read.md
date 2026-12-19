---
title: "Read typed game rules"
topic_id: core.server.rule-read
kind: reference
folders:
  - server_scripts
---

Use `rules.kjs$getInt('randomTickSpeed')` for the integer and `rules.kjs$getBoolean('keepInventory')` for the switch. After setting randomTickSpeed to 7 the integer getter returned 7 and the Boolean getter returned false. For an unknown name, `rules.get()` with that name returned null and the typed readers returned zero, false and an empty string.
