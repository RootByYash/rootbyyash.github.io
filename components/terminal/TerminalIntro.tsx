"use client";

import Link from "next/link";
import { useEffect, useId, useLayoutEffect, useReducer, useRef, useState, type KeyboardEvent, type MouseEvent } from "react";
import { completeTerminal, terminalInputLimit } from "@/lib/terminal";
import { initialTerminalSession, terminalReducer } from "@/lib/terminal-session";

function readCaret(input: HTMLInputElement) {
  return {
    position: input.selectionStart ?? input.value.length,
    selected: input.selectionStart !== input.selectionEnd,
    scrollLeft: input.scrollLeft,
  };
}

export default function TerminalIntro() {
  const id = useId();
  const [session, dispatch] = useReducer(terminalReducer, initialTerminalSession);
  const [focused, setFocused] = useState(false);
  const [caret, setCaret] = useState({ position: 0, selected: false, scrollLeft: 0 });
  const outputRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const moveToEnd = useRef(false);

  useEffect(() => {
    const output = outputRef.current;
    if (output) output.scrollTop = output.scrollHeight;
  }, [session.transcript]);

  useLayoutEffect(() => {
    const input = inputRef.current;
    if (!input) return;
    if (moveToEnd.current) {
      input.setSelectionRange(input.value.length, input.value.length);
      moveToEnd.current = false;
    }
    setCaret(readCaret(input));
  }, [session.input]);

  function handleInputKey(event: KeyboardEvent<HTMLInputElement>) {
    if (event.nativeEvent.isComposing) return;

    const input = event.currentTarget;
    const key = event.key.toLowerCase();
    const plainKey = !event.ctrlKey && !event.altKey && !event.metaKey && !event.shiftKey;
    if (plainKey && (key === "arrowup" || key === "arrowdown")) {
      event.preventDefault();
      const direction = key === "arrowup" ? -1 : 1;
      if (session.history.length && (direction === -1 || session.historyIndex !== null)) {
        input.setSelectionRange(input.value.length, input.value.length);
        setCaret(readCaret(input));
        dispatch({ type: "browse", direction });
      }
    } else if (plainKey && key === "tab" && input.selectionStart === input.value.length && input.selectionEnd === input.value.length) {
      const completion = completeTerminal(input.value);
      if (completion) {
        event.preventDefault();
        moveToEnd.current = true;
        dispatch({ type: "complete", value: completion });
      }
    } else if (event.ctrlKey && !event.altKey && !event.metaKey && !event.shiftKey) {
      if (key === "l") {
        event.preventDefault();
        dispatch({ type: "clear" });
      } else if (key === "c" && input.selectionStart === input.selectionEnd && !document.getSelection()?.toString()) {
        event.preventDefault();
        dispatch({ type: "cancel" });
      }
    }
  }

  function focusPrompt(event: MouseEvent<HTMLElement>) {
    if (!(event.target instanceof Element) || event.target.closest("input, a") || document.getSelection()?.toString()) return;
    const output = outputRef.current;
    if (output) output.scrollTop = output.scrollHeight;
    inputRef.current?.focus({ preventScroll: true });
  }

  return (
    <section
      aria-label="Simulated terminal"
      className="min-w-0 rounded-panel border border-border bg-surface font-mono"
      onClick={focusPrompt}
    >
      <header className="flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-border px-4 py-3 sm:px-6">
        <span aria-hidden="true" className="flex shrink-0 gap-1.5">
          <span className="size-2 rounded-full bg-error" />
          <span className="size-2 rounded-full bg-warning" />
          <span className="size-2 rounded-full bg-success" />
        </span>
        <p className="min-w-0 text-xs font-medium wrap-anywhere text-muted sm:text-sm">yash@rootbyyash:~</p>
      </header>
      <div
        ref={outputRef}
        role="region"
        aria-label="Terminal transcript"
        tabIndex={0}
        className="max-h-96 min-h-64 min-w-0 cursor-text space-y-4 overflow-y-auto rounded-b-panel px-4 py-5 text-sm/6 wrap-anywhere sm:px-6"
      >
        <p id={`${id}-instructions`} className="text-xs font-medium text-muted">
          Simulated terminal<span className="sr-only">. Type &apos;help&apos; to get started.</span>
        </p>
        <p id={`${id}-keys`} className="sr-only">
          Enter runs a command. Use Up and Down for history. Tab completes a unique prefix. Press Tab again, or Shift+Tab, to leave the input.
        </p>
        {session.transcript.map(({ id: entryId, command, output }) => (
          <div key={entryId}>
            <p className="font-semibold whitespace-pre-wrap text-accent">
              <span aria-hidden="true">$ </span><code>{command}</code>
            </p>
            {output.lines.map((line, index) => <p key={index} className="min-h-6 whitespace-pre-wrap">{line}</p>)}
            {output.link && (
              <Link href={output.link.href} prefetch={false} className="inline-flex min-h-11 items-center rounded-sm text-accent underline underline-offset-4">
                {output.link.label}
              </Link>
            )}
          </div>
        ))}
        <form
          className="flex min-w-0 items-center gap-[1ch] border-b-2 border-transparent text-base/6 font-semibold text-accent [font-variant-ligatures:none] has-[:focus-visible]:border-accent sm:text-sm/6"
          onSubmit={(event) => {
            event.preventDefault();
            dispatch({ type: "execute", command: session.input, now: new Date() });
          }}
        >
          <label htmlFor={`${id}-command`} className="sr-only">Terminal command</label>
          <span aria-hidden="true" className="shrink-0">$</span>
          <div className="relative min-w-0 flex-1">
            <input
              id={`${id}-command`}
              ref={inputRef}
              type="text"
              inputMode="text"
              enterKeyHint="go"
              autoComplete="off"
              autoCapitalize="none"
              spellCheck={false}
              maxLength={terminalInputLimit}
              aria-describedby={`${id}-instructions ${id}-keys`}
              className="block w-full min-w-0 appearance-none rounded-none border-0 bg-transparent p-0 pr-[1ch] text-inherit caret-transparent focus-visible:outline-none"
              value={session.input}
              onChange={(event) => dispatch({ type: "input", value: event.target.value })}
              onKeyDown={handleInputKey}
              onKeyUp={(event) => setCaret(readCaret(event.currentTarget))}
              onSelect={(event) => setCaret(readCaret(event.currentTarget))}
              onScroll={(event) => setCaret(readCaret(event.currentTarget))}
              onFocus={(event) => {
                setFocused(true);
                setCaret(readCaret(event.currentTarget));
              }}
              onBlur={() => setFocused(false)}
            />
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
              <div className="flex h-full w-max items-center" style={{ transform: `translateX(${-caret.scrollLeft}px)` }}>
                <span className="invisible whitespace-pre">{session.input.slice(0, caret.position)}</span>
                {(!focused || !caret.selected) && (
                  <span
                    className={focused
                      ? "h-[1.15em] w-[1ch] shrink-0 bg-success/75 mix-blend-screen motion-safe:animate-[terminal-cursor-blink_1.1s_step-end_infinite]"
                      : "h-[1.15em] w-[1ch] shrink-0 border border-success"}
                  />
                )}
              </div>
            </div>
          </div>
        </form>
      </div>
      <div role="status" className="sr-only">
        {session.announcement && <span key={session.revision}>{session.announcement}</span>}
      </div>
    </section>
  );
}
