---
title: "Read the ingredient inside an input"
topic_id: core.server.input-ingredient
kind: reference
folders:
  - server_scripts
---

`InputItem.of(wood, 3).ingredient` kept the original planks ingredient. It accepted oak planks. The same ingredient inside an `IngredientMatch` rejected stone. With count zero the input factory returned `InputItem.EMPTY`.
