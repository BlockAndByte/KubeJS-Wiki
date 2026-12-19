---
title: "Change a recipe component copy"
topic_id: core.server.recipe-component-copy
kind: reference
folders:
  - server_scripts
---

On a copy of the iron ingot result, `setValue(null)` made `checkEmpty()` report a missing required value. Restoring the previous value cleared the report. Calling `write()` set `shouldWrite()` on the copy only.
