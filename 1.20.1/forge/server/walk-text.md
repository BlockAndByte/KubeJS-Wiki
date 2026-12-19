---
title: "Walk a nested text component"
topic_id: core.server.walk-text
kind: reference
folders:
  - server_scripts
---

For A containing B containing C, `node.asIterable()` visited the parent first. Reading each component's string returned ABC, BC and C because the string includes descendants.
