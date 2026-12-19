<?php
/**
 * Test corpus for rules/php-dom-uaf.yaml, in `semgrep --test` format. A
 * "ruleid" comment lists the rules that must flag the next line, "ok" the rules
 * that must not, and "todook" a known false positive (flagged today, should not
 * be).
 *
 * The aliased-taint rule also fires wherever $doc->doctype reaches an insertion
 * directly, so it is listed next to the syntactic rules on those lines.
 *
 * Run:
 *   semgrep --test --config rules/php-dom-uaf.yaml tests/php-dom-uaf.php
 */

$d1 = new DOMDocument();
$d1->loadXML('<!DOCTYPE r><r><a/></r>');
$d2 = new DOMDocument();
$d2->loadXML('<root/>');
$frag = $d1->createDocumentFragment();

// ── robusta-php-dom-dtd-inserted-under-element ────────────────────────────────
// Rule 1: direct literal access $doc->doctype in the insertion call

// ruleid: robusta-php-dom-dtd-inserted-under-element,robusta-php-dom-dtd-aliased-to-insertion-taint
$d1->documentElement->appendChild($d1->doctype);

// ruleid: robusta-php-dom-dtd-inserted-under-element,robusta-php-dom-dtd-aliased-to-insertion-taint
$d1->documentElement->insertBefore($d1->doctype, $d1->documentElement->firstChild);

// ruleid: robusta-php-dom-dtd-inserted-under-element,robusta-php-dom-dtd-aliased-to-insertion-taint
$d1->documentElement->replaceChild($d1->doctype, $d1->documentElement->firstChild);

// ruleid: robusta-php-dom-dtd-inserted-under-element,robusta-php-dom-dtd-aliased-to-insertion-taint
$d1->documentElement->append($d1->doctype);

// ruleid: robusta-php-dom-dtd-inserted-under-element,robusta-php-dom-dtd-aliased-to-insertion-taint
$frag->append($d1->doctype);

// Re-inserting doctype directly under its own DOMDocument is a no-op, safe.
// Rule 1 suppresses this via pattern-not. The aliased-taint rule (rule 3) will
// still fire here because $d1->doctype taint reaches appendChild; that is an
// accepted false positive, marked todook.
// ok: robusta-php-dom-dtd-inserted-under-element
// todook: robusta-php-dom-dtd-aliased-to-insertion-taint
$d1->appendChild($d1->doctype);

// Inserting a plain element, not a doctype.
// ok: robusta-php-dom-dtd-inserted-under-element,robusta-php-dom-dtd-aliased-to-insertion-taint
$d1->documentElement->appendChild($d1->createElement('span'));

// ── robusta-php-dom-adopt-node-doctype-audit ──────────────────────────────────
// Advisory rule: adoptNode() in a scope that also accesses ->doctype.
// The rule fires on all adoptNode() calls in this file (expected at INFO level).

// ruleid: robusta-php-dom-dtd-inserted-under-element,robusta-php-dom-dtd-aliased-to-insertion-taint
$d1->documentElement->appendChild($d1->doctype);
// ruleid: robusta-php-dom-adopt-node-doctype-audit
$d2->adoptNode($d1->documentElement);

// fp-advisory: adoptNode on a plain element. Acceptable INFO-level finding —
// the advisory rule cannot distinguish safe vs. unsafe adoptNode() calls.
// ruleid: robusta-php-dom-adopt-node-doctype-audit
$d2->adoptNode($d1->createElement('div'));

// ── robusta-php-dom-dtd-clone-to-append-taint ────────────────────────────────
// Rule 2: cloned doctype flows to append() (double-append → cyclic xmlNode list)

$clone = $d1->doctype->cloneNode(false);

// First append, then a second append of the same object → UAF on shutdown.
// ruleid: robusta-php-dom-dtd-clone-to-append-taint,robusta-php-dom-dtd-aliased-to-insertion-taint
$frag->append($clone);
// ruleid: robusta-php-dom-dtd-clone-to-append-taint,robusta-php-dom-dtd-aliased-to-insertion-taint
$frag->append($clone);

// Both lines below also fire because $clone and $clone2 are both tainted
// (both originate from cloneNode on doctype). Single appends of cloned doctypes
// in legacy DOM are also unsafe and worth flagging.
$clone2 = $d1->doctype->cloneNode(false);
// ruleid: robusta-php-dom-dtd-clone-to-append-taint,robusta-php-dom-dtd-aliased-to-insertion-taint
$frag->append($clone);
// ruleid: robusta-php-dom-dtd-clone-to-append-taint,robusta-php-dom-dtd-aliased-to-insertion-taint
$frag->append($clone2);

// Appending a non-doctype element: different bug class, unrelated.
$span = $d1->createElement('span');
// ok: robusta-php-dom-dtd-clone-to-append-taint
$frag->append($span);
// ok: robusta-php-dom-dtd-clone-to-append-taint
$frag->append($span);

// ── robusta-php-dom-dtd-aliased-to-insertion-taint ───────────────────────────
// Rule 3: $dt = $doc->doctype; $elem->appendChild($dt) — aliased path.
// The syntactic rule misses this because $dt is a variable, not a literal
// property access. The taint rule catches it.

$dt = $d1->doctype;
// ruleid: robusta-php-dom-dtd-aliased-to-insertion-taint
$d1->documentElement->appendChild($dt);
// ruleid: robusta-php-dom-adopt-node-doctype-audit
$d2->adoptNode($d1->documentElement);

// ── robusta-php-dom-dtd-inline-clone-append ──────────────────────────────────
// Rule 4: inline cloneNode() on doctype appended without intermediate variable

// ruleid: robusta-php-dom-dtd-inline-clone-append,robusta-php-dom-dtd-clone-to-append-taint,robusta-php-dom-dtd-aliased-to-insertion-taint
$frag->append($d1->doctype->cloneNode(false));

// Cloning and appending a regular element inline: not a doctype.
// ok: robusta-php-dom-dtd-inline-clone-append
$frag->append($d1->documentElement->cloneNode(true));
