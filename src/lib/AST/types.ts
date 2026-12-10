import type { UnresolvedTask } from "../networking/types";

export const Ops = ["eq", "neq", "gt", "lt", "gte", "lte", "in", "containsAny"];

export type Op = (typeof Ops)[number];

export type FilterSpec =
  | { type: "condition"; field: string; op: Op; value: string }
  | { type: "group"; logic: "and" | "or"; children: FilterSpec[] };

export type Value = {
  type: "literal" | keyof UnresolvedTask;
  value: string | string[] | number | number[]
};

export type ResolvedFilterSpec =
  | { type: "condition"; field: string; op: Op; value: Value }
  | { type: "group"; logic: "and" | "or"; children: FilterSpec[] };
