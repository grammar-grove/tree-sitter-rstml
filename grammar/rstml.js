/**
 * @file The rstml templates of Leptos and similar frameworks, as an extension of the Rust grammar
 * @author Ryan Halliwell <git@rayliwell.com>
 * @license MIT
 */

/// <reference types="tree-sitter-cli/dsl" />
// @ts-check

const Rust = require("./rust").default;

/**
 * @param {string} name
 * @param {Record<string, any>} overrides rules that differ between the two grammars
 * @param {object} [options] grammar properties beside the rules
 */
module.exports = function defineGrammar(name, overrides, options = {}) {
  return grammar(Rust, {
    name,
    ...options,

    rules: {
      _node: ($) => choice($._node_except_block, $.block),

      _node_except_block: ($) =>
        choice(
          $.element_node,
          $.self_closing_element_node,
          $.doctype_node,
          $.comment_node,
          $.raw_string_literal,
          $.string_literal,
          $.text_node,
        ),

      doctype_node: ($) => seq("<!", /[Dd][Oo][Cc][Tt][Yy][Pp][Ee]/, repeat(/[^>]/), token(prec(1, ">"))),

      comment_node: ($) => seq("<!--", choice($.raw_string_literal, $.string_literal), token(prec(1, "-->"))),

      self_closing_element_node: ($) =>
        seq(
          "<",
          choice(field("name", choice($.node_identifier, $.generic_identifier)), $.block),
          repeat(field("attribute", $._node_attribute)),
          token(prec(1, "/>")),
        ),

      element_node: ($) => seq(field("open_tag", $.open_tag), repeat($._node), field("close_tag", $.close_tag)),

      open_tag: ($) =>
        seq(
          "<",
          optional(seq(field("name", $.node_identifier), repeat(field("attribute", $._node_attribute)))),
          token(prec(1, ">")),
        ),

      close_tag: ($) => seq("</", optional(field("name", $.node_identifier)), ">"),

      _node_attribute: ($) => choice($.node_identifier, $.node_attribute, $.block),

      node_attribute: ($) =>
        seq(field("name", $.node_identifier), "=", field("value", alias($._expression, $.rust_expression))),

      node_identifier: ($) => sepBy1(choice(":", "::", "-"), alias($._node_identifier_part, $.identifier)),

      generic_identifier: ($) => seq($.node_identifier, seq("<", $._type, ">")),

      _node_identifier_part: (_) => /[\p{XID_Start}_][\p{XID_Continue}_]*/,

      // Below the comments, which are written between nodes as in Rust.
      text_node: (_) => token(prec(-1, /[^{}<>"\s]([^{}<>\n"]*[^{}<>"\s])?/)),

      ...overrides,
    },
  });
};

/**
 * @param {RuleOrLiteral} sep
 * @param {RuleOrLiteral} rule
 */
function sepBy1(sep, rule) {
  return seq(rule, repeat(seq(sep, rule)));
}
