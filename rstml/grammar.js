const defineGrammar = require("../grammar/rstml");

module.exports = defineGrammar("rstml", {
  source_file: ($) => choice($.delim_nodes, repeat1($._node_except_block)),

  delim_nodes: ($) => seq("{", repeat($._node), "}"),
});
