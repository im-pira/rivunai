# Registry source

Put each distributable item in its own kebab-case directory, such as
`src/registry/<item-name>/`. Keep supporting files with the item and use
relative imports between them. List each shipped file in the root
`registry.json`. Preserve the relative layout in the install targets when
files import each other.
