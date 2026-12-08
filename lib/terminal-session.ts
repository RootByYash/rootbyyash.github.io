import { profile } from "../content/profile";
import { executeTerminal, terminalHistoryLimit, terminalInputLimit, type TerminalOutput } from "./terminal";
import { terminalFiles } from "./terminal-files";

const transcriptLimit = 30;

type TerminalEntry = {
  id: number;
  command: string;
  output: TerminalOutput;
};

type TerminalSession = {
  input: string;
  history: readonly string[];
  historyIndex: number | null;
  draft: string;
  transcript: readonly TerminalEntry[];
  revision: number;
  announcement: string;
};

type TerminalAction =
  | { type: "input"; value: string }
  | { type: "complete"; value: string }
  | { type: "execute"; command: string; now: Date }
  | { type: "browse"; direction: -1 | 1 }
  | { type: "clear" }
  | { type: "cancel" };

export const initialTerminalSession: TerminalSession = {
  input: "",
  history: [],
  historyIndex: null,
  draft: "",
  transcript: [
    { id: -2, command: "whoami", output: { kind: "output", lines: [profile.terminalUsername] } },
    { id: -1, command: "cat focus.txt", output: { kind: "output", lines: terminalFiles["focus.txt"] } },
    { id: 0, command: "cat mission.txt", output: { kind: "output", lines: terminalFiles["mission.txt"] } },
  ],
  revision: 0,
  announcement: "",
};

function announce(state: TerminalSession, announcement: string): TerminalSession {
  return { ...state, revision: state.revision + 1, announcement };
}

function addEntry(state: TerminalSession, command: string, output: TerminalOutput): readonly TerminalEntry[] {
  return [...state.transcript, { id: state.revision + 1, command, output }].slice(-transcriptLimit);
}

export function terminalReducer(state: TerminalSession, action: TerminalAction): TerminalSession {
  switch (action.type) {
    case "input":
      return { ...state, input: action.value.slice(0, terminalInputLimit), historyIndex: null, draft: "" };
    case "complete":
      return announce(
        { ...state, input: action.value, historyIndex: null, draft: "" },
        `Completed to ${action.value.trim()}.`,
      );
    case "browse": {
      const count = state.history.length;
      if (!count || (state.historyIndex === null && action.direction === 1)) return state;
      const index = Math.max(0, (state.historyIndex ?? count) + action.direction);
      const draft = state.historyIndex === null ? state.input : state.draft;
      if (index === count) return { ...state, input: draft, historyIndex: null, draft: "" };
      return { ...state, input: state.history[index], historyIndex: index, draft };
    }
    case "clear":
      return announce({ ...state, transcript: [] }, "Terminal output cleared.");
    case "cancel":
      return announce({
        ...state,
        input: "",
        historyIndex: null,
        draft: "",
        transcript: state.input ? addEntry(state, "^C", { kind: "output", lines: [] }) : state.transcript,
      }, "Input canceled.");
    case "execute": {
      const command = action.command.slice(0, terminalInputLimit).trim();
      if (!command) return state;
      const history = [...state.history, command].slice(-terminalHistoryLimit);
      const result = executeTerminal(command, history, action.now);
      if (!result) return state;
      const next = {
        ...state,
        input: "",
        history,
        historyIndex: null,
        draft: "",
      };
      if (result.kind === "clear") return announce({ ...next, transcript: [] }, "Terminal output cleared.");
      const summary = result.lines[0]?.slice(0, 120);
      const response = summary || "Command completed.";
      return announce(
        { ...next, transcript: addEntry(state, command, result) },
        `${response}${result.lines.length > 1 ? ` ${result.lines.length} lines of output.` : ""}${result.link ? ` Link available: ${result.link.label}.` : ""}`,
      );
    }
  }
}
