---
title: "Stop later advancement listeners"
topic_id: core.server.cancel-advancement
kind: reference
folders:
  - server_scripts
---

Canceling PlayerEvents.advancement skipped the second listener for the story root. The player still earned the advancement. To take it away, revoke it explicitly.
