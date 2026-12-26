const defineGrammar = require("../grammar/rstml");

module.exports = defineGrammar(
  "rust_with_rstml",
  {
    // `view` is a keyword where a macro name can stand, so it is also listed with the words that stay identifiers.
    _reserved_identifier: ($, previous) => choice(previous, alias("view", $.identifier)),

    macro_invocation: ($, previous) =>
      choice(
        previous,
        prec.dynamic(1, seq(field("macro", alias($.rstml_macro_identifier, $.identifier)), "!", $.delim_nodes)),
      ),

    rstml_macro_identifier: (_) => "view",

    delim_nodes: ($) => seq("{", repeat($._node), "}"),
  },
  {
    conflicts: ($, previous) => previous.concat([[$.macro_invocation, $.rstml_macro_identifier]]),
  },
);
