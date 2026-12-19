---
title: "Choose a script filename and folder depth"
topic_id: core.server.script-file-selection
kind: reference
folders:
  - server_scripts
---

The server loaded a nested `.js` file and JavaScript saved in a `.ts` file. This only tested JavaScript syntax. It skipped `.d.ts`, `.js.disabled` and `.JS`. Counting from `server_scripts`, a file inside nine nested folders loaded. A file inside ten nested folders was skipped.
