function timers(input) {
  // ruleid: robusta-vibe-eval-usage
  eval(input);
  // ruleid: robusta-vibe-eval-usage
  setTimeout("run(" + input + ")", 100);
  // ruleid: robusta-vibe-eval-usage
  setInterval(`run(${input})`, 100);
  // ok: robusta-vibe-eval-usage
  setTimeout(() => run(input), 100);
  // ok: robusta-vibe-eval-usage
  setTimeout(function () { run(input); }, 100);
  // ok: robusta-vibe-eval-usage
  setInterval(tick, 1000);
  // ok: robusta-vibe-eval-usage
  setTimeout(resolve);
}

function more(input) {
  // ruleid: robusta-vibe-eval-usage
  new Function("return " + input);
  // ok: robusta-vibe-eval-usage
  eval("1 + 1");
  // ok: robusta-vibe-eval-usage
  setTimeout("tick()", 100);
}
