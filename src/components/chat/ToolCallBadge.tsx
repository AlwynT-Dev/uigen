"use client";

import { Loader2, FilePlus, FilePen, Trash2, ArrowRightLeft, FileSearch } from "lucide-react";
import type { ToolInvocation } from "ai";

function getFileName(path: string): string {
  return path?.split("/").pop() ?? path;
}

function getLabel(toolName: string, args: Record<string, unknown>): { icon: React.ReactNode; text: string } {
  if (toolName === "str_replace_editor") {
    const command = args.command as string;
    const file = getFileName(args.path as string);
    switch (command) {
      case "create":
        return { icon: <FilePlus className="w-3 h-3" />, text: `Creating ${file}` };
      case "str_replace":
      case "insert":
        return { icon: <FilePen className="w-3 h-3" />, text: `Editing ${file}` };
      case "view":
        return { icon: <FileSearch className="w-3 h-3" />, text: `Reading ${file}` };
      default:
        return { icon: <FilePen className="w-3 h-3" />, text: `Editing ${file}` };
    }
  }

  if (toolName === "file_manager") {
    const command = args.command as string;
    const file = getFileName(args.path as string);
    const newFile = getFileName(args.new_path as string);
    switch (command) {
      case "rename":
        return { icon: <ArrowRightLeft className="w-3 h-3" />, text: `Renaming ${file} → ${newFile}` };
      case "delete":
        return { icon: <Trash2 className="w-3 h-3" />, text: `Deleting ${file}` };
    }
  }

  return { icon: null, text: toolName };
}

interface ToolCallBadgeProps {
  tool: ToolInvocation;
}

export function ToolCallBadge({ tool }: ToolCallBadgeProps) {
  const done = tool.state === "result";
  const { icon, text } = getLabel(tool.toolName, (tool.args ?? {}) as Record<string, unknown>);

  return (
    <div className="inline-flex items-center gap-2 mt-2 px-3 py-1.5 bg-neutral-50 rounded-lg text-xs border border-neutral-200">
      {done ? (
        <div className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
      ) : (
        <Loader2 className="w-3 h-3 animate-spin text-blue-600 shrink-0" />
      )}
      <span className="text-neutral-600">{icon}</span>
      <span className="text-neutral-700">{text}</span>
    </div>
  );
}
