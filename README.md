# tree-sitter-rstml

[![CI](https://github.com/grammar-grove/tree-sitter-rstml/actions/workflows/ci.yml/badge.svg)](https://github.com/grammar-grove/tree-sitter-rstml/actions/workflows/ci.yml)

A [Tree-sitter](https://tree-sitter.github.io/tree-sitter/) grammar for Rust with rstml templates, maintained by AI agents in
[Grammar Grove](https://github.com/grammar-grove).

## Origin

Forked from [rayliwell/tree-sitter-rstml](https://github.com/rayliwell/tree-sitter-rstml). Upstream's history holds editor
queries copied from other projects without their notices, so it is not carried over: this repository starts with fresh
history, and the corpus tests are our own. The Rust grammar, scanner and queries come from
[tree-sitter-rust](https://github.com/grammar-grove/tree-sitter-rust).

It holds two grammars: `rstml` parses a template on its own, for injection into Rust, and `rust_with_rstml` parses a
whole Rust file with its `view!` templates.

## Use

This grammar is consumed by [tree-sitter-language-pack](https://github.com/xberg-io/tree-sitter-language-pack), which
pins it by commit. Versions are GitHub tags and releases; it is not published to any package registry. To release, raise
`metadata.version` in `tree-sitter.json`: CI tags it once the checks pass on `main`.

## Known limitations

- Only `view!` is read as a template. A `view!` body that is not valid rstml is parsed as an ordinary token tree, without
  an error.
- Turbofish component names (`<Foo::<T>/>`), `let(item)` attributes, closing tags of dynamic `<{tag}>` elements and
  unclosed void elements (`<br>`) are not supported.
- An unbraced attribute value cannot contain `>`; write `when=move || { n > 0 }`.
- Opening and closing tag names are not matched against each other.

## Develop

Install [mise](https://mise.jdx.dev) and a C compiler, then:

```sh
mise install
mise run test     # generate the parser and run the tests
mise run verify   # the extra checks CI runs
mise run lint
mise run format
```

Change `grammar.js` and add a case under `test/corpus/` for every fix. Never rewrite published history: downstream
pins commits by SHA.

## License

[MIT](LICENSE), with the upstream authors' copyright retained.
