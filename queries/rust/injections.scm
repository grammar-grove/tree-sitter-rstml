; Copied from https://github.com/grammar-grove/tree-sitter-rust (queries/injections.scm)
; at b07aa4f3d12d55019da98d971d42e797dd502e8c. MIT license, see ../../LICENSE.

((macro_invocation
  (token_tree) @injection.content)
 (#set! injection.language "rust")
 (#set! injection.include-children))

((macro_rule
  (token_tree) @injection.content)
 (#set! injection.language "rust")
 (#set! injection.include-children))

; Cargo frontmatter is TOML; the info string names the tool, not the language.
((frontmatter
  (frontmatter_content) @injection.content)
  (#set! injection.language "toml"))
