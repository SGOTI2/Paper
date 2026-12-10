import { expect, test } from "vitest";
import parseTokens from "../parseTokens";
import type { ASTContext, FilterSpec, ResolvedFilterSpec } from "../types";

const noContext: ASTContext = {
  vars: [],
  objects: [],
};

const basicSpec: FilterSpec = {
  type: "condition",
  lhs: "123.997",
  op: "eq",
  rhs: "-1.02",
};

const resolvedBasicSpec: ResolvedFilterSpec = {
  type: "condition",
  lhs: {
    isArray: false,
    type: "literal",
    value: 123.997,
  },
  op: "eq",
  rhs: {
    isArray: false,
    type: "literal",
    value: -1.02,
  },
};

test("basic filter resolution", () => {
  expect(parseTokens(basicSpec, noContext)).toStrictEqual(resolvedBasicSpec);
  expect(
    parseTokens(
      {
        type: "condition",
        lhs: "-4295.2841..[...]{*}",
        op: "neq",
        rhs: `"'\\"\\"'"`,
      },
      noContext,
    ),
  ).toStrictEqual({
    type: "condition",
    lhs: {
      isArray: false,
      type: "literal",
      value: -4295.2841,
    },
    op: "neq",
    rhs: {
      isArray: false,
      type: "literal",
      value: `'\\"\\"'`,
    },
  });
});

test.for([["and"], ["or"]])("parses group logic: %s", ([logic]) => {
  expect(
    parseTokens(
      {
        type: "group",
        logic: logic as "and" | "or",
        children: [basicSpec, basicSpec],
      },
      noContext,
    ),
  ).toStrictEqual({
    type: "group",
    logic: logic,
    children: [resolvedBasicSpec, resolvedBasicSpec],
  });
});
