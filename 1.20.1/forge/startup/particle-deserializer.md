---
title: "Assign a particle deserializer"
topic_id: core.startup.particle-deserializer
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.particle-deserializer.example1
---

Save the following script before starting Minecraft. Restart after changing startup scripts.

`kubejs/startup_scripts/particle-deserializer.js`

## Syntax

`builder.deserializer(parser)` assigns the dust parser to the first particle. The second uses the default for comparison.

## Example

```javascript
// The ID selects the registry. The function adds entries to it.
StartupEvents.registry('particle_type', event => {
	// Read the vanilla dust type.
	const dust = Java.loadClass('net.minecraft.core.particles.ParticleTypes').DUST
	// Reuse its parser.
	event.create('colored_dust').deserializer(dust.getDeserializer())
	// Register a second particle without a custom parser.
	event.create('plain_dust')
})
```

## What it does

Calling `deserializer` on the particle builder with the vanilla dust parser retained the same parser in the registered particle type. The simple control had a codec, while the custom parser type returned null for its codec. Registration alone does not establish client rendering or data serialization.
