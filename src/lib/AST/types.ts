import type { UnresolvedTask } from "../networking/types";

export const Ops = ["eq", "neq", "gt", "lt", "gte", "lte", "in", "containsAny"];

export type Op = (typeof Ops)[number];

export type FilterSpec =
  | { type: "condition"; field: string; op: Op; value: string }
  | { type: "group"; logic: "and" | "or"; children: FilterSpec[] };

export type Value = {
  type: "literal" | keyof UnresolvedTask;
} & (
  | {
      isArray: false;
      value: string | number | null;
    }
  | {
      isArray: true;
      value: Value[];
    }
);

export type ResolvedFilterSpec =
  | { type: "condition"; field: Value; op: Op; value: Value }
  | { type: "group"; logic: "and" | "or"; children: ResolvedFilterSpec[] };

export type ASTContextVariable = {
  name: string;
  value: string | number | null;
};

export type ASTContextObject = {
  name: keyof UnresolvedTask;
  options: ASTContextVariable[];
};

export type ASTContext = {
  vars: ASTContextVariable[];
  objects: ASTContextObject[];
};
