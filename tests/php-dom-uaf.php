<?php
/**
 * Test corpus for php-dom-uaf.yaml
 *
 * Lines preceded by "// ruleid: <id>" must be flagged by that rule.
 * Lines preceded by "// ok:" must NOT be flagged.
 * Lines preceded by "// fp-taint:" are known, accepted taint-rule false positives
 * explained in comments.
 *
 * Run:
 *   semgrep --config php-dom-uaf.yaml tests/php-dom-uaf.php
 */

$d1 = new DOMDocument();
$d1->loadXML('<!DOCTYPE r><r><a/></r>');
$d2 = new DOMDocument();
$d2->loadXML('<root/>');
$frag = $d1->createDocumentFragment();

// ── robusta-php-dom-dtd-inserted-under-element ────────────────────────────────
// Rule 1: direct literal access $doc->doctype in the insertion call

// ruleid: robusta-php-dom-dtd-inserted-under-element
$d1->documentElement->appendChild($d1->doctype);

// ruleid: robusta-php-dom-dtd-inserted-under-element
$d1->documentElement->insertBefore($d1->doctype, $d1->documentElement->firstChild);

// ruleid: robusta-php-dom-dtd-inserted-under-element
$d1->documentElement->replaceChild($d1->doctype, $d1->documentElement->firstChild);

// ruleid: robusta-php-dom-dtd-inserted-under-element
$d1->documentElement->append($d1->doctype);

// ruleid: robusta-php-dom-dtd-inserted-under-element
$frag->append($d1->doctype);

// ok: re-inserting doctype directly under its own DOMDocument — no-op, safe.
// Rule 1 suppresses this via pattern-not. The aliased-taint rule (rule 3) will
// still fire here because $d1->doctype taint reaches appendChild; that is an
// accepted false positive documented as fp-taint below.
// fp-taint: robusta-php-dom-dtd-aliased-to-insertion-taint
$d1->appendChild($d1->doctype);

// ok: inserting a plain element, not a doctype
$d1->documentElement->appendChild($d1->createElement('span'));

// ── robusta-php-dom-adopt-node-doctype-audit ──────────────────────────────────
// Advisory rule: adoptNode() in a scope that also accesses ->doctype.
// The rule fires on all adoptNode() calls in this file (expected at INFO level).

// ruleid: robusta-php-dom-dtd-inserted-under-element (line 44, also advisory)
$d1->documentElement->appendChild($d1->doctype);
$d2->adoptNode($d1->documentElement);  // advisory fires here too

// fp-advisory: adoptNode on a plain element. Acceptable INFO-level finding —
// the advisory rule cannot distinguish safe vs. unsafe adoptNode() calls.
$d2->adoptNode($d1->createElement('div'));

// ── robusta-php-dom-dtd-clone-to-append-taint ────────────────────────────────
// Rule 2: cloned doctype flows to append() (double-append → cyclic xmlNode list)

$clone = $d1->doctype->cloneNode(false);

// ruleid: robusta-php-dom-dtd-clone-to-append-taint
$frag->append($clone);    // first append
// ruleid: robusta-php-dom-dtd-clone-to-append-taint
$frag->append($clone);    // second append — same object → UAF on shutdown

// Both lines below also fire because $clone and $clone2 are both tainted
// (both originate from cloneNode on doctype). Single appends of cloned doctypes
// in legacy DOM are also unsafe and worth flagging.
$clone2 = $d1->doctype->cloneNode(false);
$frag->append($clone);
$frag->append($clone2);

// ok: appending a non-doctype element — different bug class, unrelated
$span = $d1->createElement('span');
$frag->append($span);
$frag->append($span);

// ── robusta-php-dom-dtd-aliased-to-insertion-taint ───────────────────────────
// Rule 3: $dt = $doc->doctype; $elem->appendChild($dt) — aliased path.
// The syntactic rule misses this because $dt is a variable, not a literal
// property access. The taint rule catches it.

$dt = $d1->doctype;
// ruleid: robusta-php-dom-dtd-aliased-to-insertion-taint
$d1->documentElement->appendChild($dt);
$d2->adoptNode($d1->documentElement);  // advisory fires here as well

// ── robusta-php-dom-dtd-inline-clone-append ──────────────────────────────────
// Rule 4: inline cloneNode() on doctype appended without intermediate variable

// ruleid: robusta-php-dom-dtd-inline-clone-append
$frag->append($d1->doctype->cloneNode(false));

// ok: cloning and appending a regular element inline — not a doctype
$frag->append($d1->documentElement->cloneNode(true));
