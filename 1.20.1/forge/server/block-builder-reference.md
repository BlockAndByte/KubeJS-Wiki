---
title: "Check a block builder reference"
topic_id: core.server.block-builder-reference
kind: reference
folders:
  - server_scripts
---

createProperties retained the original block builder. The stone block returned a temporary builder assigned with setBlockBuilder, while a basic custom block still returned its original builder. This checks the reference only.
