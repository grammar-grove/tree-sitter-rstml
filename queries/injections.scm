; A `view!` nested in a template holds a template; other macros hold Rust.
((macro_invocation
  macro: (identifier) @_name
  (token_tree) @injection.content)
  (#eq? @_name "view")
  (#set! injection.language "rstml")
  (#set! injection.include-children))

((macro_invocation
  macro: (identifier) @_name
  (token_tree) @injection.content)
  (#not-eq? @_name "view")
  (#set! injection.language "rust")
  (#set! injection.include-children))
