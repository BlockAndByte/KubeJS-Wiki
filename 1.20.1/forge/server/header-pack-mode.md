---
title: "Load a script for a pack mode"
topic_id: core.server.header-pack-mode
kind: reference
folders:
  - server_scripts
---

A file with `// packmode: orchard` initially stayed inactive. After `/kjs packmode orchard` and `/kjs reload server_scripts`, it ran between the higher-priority file and the default-priority file.
