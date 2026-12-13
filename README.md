# Block & Byte KubeJS Wiki

[Read the wiki](https://blockandbyte.github.io/KubeJS-Wiki/)

GitHub Pages builds the Markdown articles on the main branch with Jekyll and the GitHub Flavored Markdown parser. You can edit the wiki in GitHub without installing a local toolchain.

## Add an article

1. Choose the appropriate folder and create a Markdown file with a lowercase, hyphenated name. Copy the front matter from a nearby article and change its title.
2. Describe the verified behavior, show a complete fenced code example with the language specified, and explain what it does. Use the verified version in the header. Document an issue only when a control reproduces it.
3. Link the article from the folder’s `index.md`. Use relative Markdown links. The search index and folder navigation include pages that use the `wiki` layout. The named server subgroups are defined in `search.js`.
4. Review the Pages build and check the published example. Keep private paths, authorization tokens, and logs out of the repository.

## Shared elements

- `_layouts/wiki.html` supplies the site header, favicon, navigation, and page title.
- `_includes/modifiers.md` contains the shared Markdown reference. The include type selects the applicable methods.
- To display a recipe, use the heading attribute shown in [the shaped example](server/add-shaped-recipe.md). Match each identifier to an entry in `recipe-diagrams.json`.
- Use a Markdown blockquote below an Issues heading to highlight a verified limitation.
- The [asset credits](credits.md) explain Minecraft imagery. Prism is distributed under its [MIT license](assets/prism/LICENSE.txt).
