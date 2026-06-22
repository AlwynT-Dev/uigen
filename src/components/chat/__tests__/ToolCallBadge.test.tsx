import { test, expect, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import { ToolCallBadge } from "../ToolCallBadge";
import type { ToolInvocation } from "ai";

afterEach(() => {
  cleanup();
});

function makeTool(overrides: Partial<ToolInvocation>): ToolInvocation {
  return {
    toolCallId: "test-id",
    toolName: "str_replace_editor",
    args: {},
    state: "call",
    ...overrides,
  } as ToolInvocation;
}

test("str_replace_editor create shows 'Creating <filename>'", () => {
  render(
    <ToolCallBadge
      tool={makeTool({ args: { command: "create", path: "/src/components/Button.tsx" } })}
    />
  );
  expect(screen.getByText("Creating Button.tsx")).toBeDefined();
});

test("str_replace_editor str_replace shows 'Editing <filename>'", () => {
  render(
    <ToolCallBadge
      tool={makeTool({ args: { command: "str_replace", path: "/src/App.jsx" } })}
    />
  );
  expect(screen.getByText("Editing App.jsx")).toBeDefined();
});

test("str_replace_editor insert shows 'Editing <filename>'", () => {
  render(
    <ToolCallBadge
      tool={makeTool({ args: { command: "insert", path: "/src/utils/helpers.ts" } })}
    />
  );
  expect(screen.getByText("Editing helpers.ts")).toBeDefined();
});

test("str_replace_editor view shows 'Reading <filename>'", () => {
  render(
    <ToolCallBadge
      tool={makeTool({ args: { command: "view", path: "/src/index.tsx" } })}
    />
  );
  expect(screen.getByText("Reading index.tsx")).toBeDefined();
});

test("file_manager rename shows 'Renaming a → b'", () => {
  render(
    <ToolCallBadge
      tool={makeTool({
        toolName: "file_manager",
        args: { command: "rename", path: "/src/Old.tsx", new_path: "/src/New.tsx" },
      })}
    />
  );
  expect(screen.getByText("Renaming Old.tsx → New.tsx")).toBeDefined();
});

test("file_manager delete shows 'Deleting <filename>'", () => {
  render(
    <ToolCallBadge
      tool={makeTool({
        toolName: "file_manager",
        args: { command: "delete", path: "/src/Unused.tsx" },
      })}
    />
  );
  expect(screen.getByText("Deleting Unused.tsx")).toBeDefined();
});

test("unknown tool falls back to tool name", () => {
  render(
    <ToolCallBadge
      tool={makeTool({ toolName: "some_unknown_tool", args: {} })}
    />
  );
  expect(screen.getByText("some_unknown_tool")).toBeDefined();
});

test("in-progress state renders spinner, not green dot", () => {
  const { container } = render(
    <ToolCallBadge
      tool={makeTool({ state: "call", args: { command: "create", path: "/src/App.jsx" } })}
    />
  );
  // Spinner has animate-spin class; green dot does not
  expect(container.querySelector(".animate-spin")).toBeTruthy();
  expect(container.querySelector(".bg-emerald-500")).toBeNull();
});

test("result state renders green dot, not spinner", () => {
  const { container } = render(
    <ToolCallBadge
      tool={makeTool({ state: "result", result: "ok", args: { command: "create", path: "/src/App.jsx" } })}
    />
  );
  expect(container.querySelector(".bg-emerald-500")).toBeTruthy();
  expect(container.querySelector(".animate-spin")).toBeNull();
});
