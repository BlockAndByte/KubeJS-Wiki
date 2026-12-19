---
title: "Assign a particle deserializer"
topic_id: core.startup.particle-deserializer
kind: reference
folders:
  - startup_scripts
---

Calling `deserializer` on the particle builder with the vanilla dust parser retained the same parser in the registered particle type. The simple control had a codec, while the custom parser type returned null for its codec. Registration alone does not establish client rendering or data serialization.
