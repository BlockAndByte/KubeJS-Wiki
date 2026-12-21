---
title: "Define a class at startup"
topic_id: addon.classjs.class
kind: guide
addon_id: classjs
section: Addons
folders:
  - startup_scripts
examples:
  - addon.classjs.class.example1
---

Requires [ClassJS 0.1-alpha.6](https://modrinth.com/mod/classjs/version/5Ofxu8pt).

`kubejs/startup_scripts/classjs_class.js`

## Syntax

`ClassCreator.create('Orchard')` Define a public Java class with a no-argument constructor.

## Example

```javascript
// Define a public Java class with a no-argument constructor.
const Orchard = ClassCreator.create('Orchard')
	.toPublic()
	.defaultConstructor()
	// Name the method, give it no parameters and return a string.
	.createMethod('fruit', [], 'java.lang.String')
		.toPublic()
		.code(builder => {
			builder.pushString('apple').returnObject()
		})
	.defineClass()

// Create an instance and read the method result.
global.orchardFruit = new Orchard().fruit()
console.info(global.orchardFruit)
```

## What it does

The script creates an Orchard class and calls its fruit method. The result is apple. ClassCreator is available in startup scripts. A server script can read the saved result from global.orchardFruit.
