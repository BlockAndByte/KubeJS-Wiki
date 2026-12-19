---
title: "Recognize an early tag callback"
topic_id: core.server.tag-read-phases
kind: reference
folders:
  - server_scripts
---

Reading `getObjectIds()` on a tag during preparation returned an empty list. At that point `event.vanillaRegistry` was null. The callback ran again with the item registry available. Read the tag before checking for the registry. Returning early on an empty `getElementIds()` alone skipped the edits in the initial test.
