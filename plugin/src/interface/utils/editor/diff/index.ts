import { DefaultLinesDiffComputer as MonacoDefaultLinesDiffComputer } from "monaco-editor/esm/vs/editor/common/diff/defaultLinesDiffComputer/defaultLinesDiffComputer.js";

type VSDefaultLinesDiffComputer =
  typeof import("@vscode/src/src/vs/editor/common/diff/defaultLinesDiffComputer/defaultLinesDiffComputer").DefaultLinesDiffComputer;

export const DefaultLinesDiffComputer =
  MonacoDefaultLinesDiffComputer as unknown as VSDefaultLinesDiffComputer;

export type {
  ILinesDiffComputer,
  ILinesDiffComputerOptions,
  LinesDiff,
  MovedText,
} from "@vscode/src/src/vs/editor/common/diff/defaultLinesDiffComputer/defaultLinesDiffComputer";
