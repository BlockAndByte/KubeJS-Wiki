---
title: "Read a compressed NBT file"
topic_id: core.server.nbtio-read
kind: reference
folders:
  - server_scripts
---

`NBTIO.read('kubejs/audit-compound.dat')` returned null before the file existed. After writing the compound, `getString('name')` returned Oak and `getInt('value')` returned 42.
