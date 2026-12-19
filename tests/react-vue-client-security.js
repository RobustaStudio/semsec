export function timers(userInput, fn) {
  // ok: robusta-vibe-eval-usage
  setTimeout(() => refresh(), 1000)
  // ok: robusta-vibe-eval-usage
  setInterval(fn, 5000)
  // ok: robusta-vibe-eval-usage
  setTimeout(function () { poll() }, 100)
  // ok: robusta-vibe-eval-usage
  window.setTimeout(fn, 10)
  // ok: robusta-vibe-eval-usage
  setTimeout("tick()", 10)
  // ruleid: robusta-vibe-eval-usage
  setTimeout("run(" + userInput + ")", 10)
  // ruleid: robusta-vibe-eval-usage
  setInterval(`update(${userInput})`, 10)
  // ruleid: robusta-vibe-eval-usage
  window.setTimeout("go('" + userInput + "')", 0)
}

export function evals(userInput) {
  // ruleid: robusta-vibe-eval-usage
  eval(userInput)
  // ruleid: robusta-vibe-eval-usage
  const f = new Function('a', userInput)
  // ok: robusta-vibe-eval-usage
  eval("1 + 1")
  return f
}
