import { assert, expect, expectTypeOf, test } from "vitest";
import { resolveToken } from "../parseTokens";
import type { ASTContext, Value } from "../types";

const noContext: ASTContext = {
  vars: [],
  objects: [],
};

const withContext: ASTContext = {
  vars: [
    {
      name: "duplicate",
      value: 0,
    },
    {
      name: "duplicate",
      value: 0,
    },
    {
      name: "num",
      value: -1.01,
    },
    {
      name: "str",
      value: `Hi12\\'\\"`,
    },
  ],
  objects: [
    {
      name: "status",
      options: [
        {
          name: "duplicate",
          value: 0,
        },
        {
          name: "duplicate",
          value: 0,
        },
        {
          name: "num",
          value: -1.01,
        },
        {
          name: "str",
          value: `Hi12\\'\\"`,
        },
      ],
    },
    {
      name: "name",
      options: [],
    },
    {
      name: "name",
      options: [],
    },
  ],
};

test("numbers are parsed", () => {
  expect(resolveToken("0", noContext)).toStrictEqual({
    type: "literal",
    isArray: false,
    value: 0,
  });
  expect(resolveToken("-155", noContext)).toStrictEqual({
    type: "literal",
    isArray: false,
    value: -155,
  });
  expect(resolveToken("-1.999243", noContext)).toStrictEqual({
    type: "literal",
    isArray: false,
    value: -1.999243,
  });
  expect(resolveToken("-1245.6789...", noContext)).toStrictEqual({
    type: "literal",
    isArray: false,
    value: -1245.6789,
  });
  expect(resolveToken("-1245.6789..[..*{}.]", noContext)).toStrictEqual({
    type: "literal",
    isArray: false,
    value: -1245.6789,
  });
});

test("strings are parsed", () => {
  expect(resolveToken(`"Hi"`, noContext)).toStrictEqual({
    type: "literal",
    isArray: false,
    value: "Hi",
  });
  expect(resolveToken(`'BoJ0ur'`, noContext)).toStrictEqual({
    type: "literal",
    isArray: false,
    value: "BoJ0ur",
  });
  expect(resolveToken(`'\\'""\\''`, noContext)).toStrictEqual({
    type: "literal",
    isArray: false,
    value: `\\'""\\'`,
  });
  expect(resolveToken(`'0'`, noContext)).toStrictEqual({
    type: "literal",
    isArray: false,
    value: "0",
  });
  expect(resolveToken(`'[...]'`, noContext)).toStrictEqual({
    type: "literal",
    isArray: false,
    value: "[...]",
  });
});

test("array is parsed correctly", () => {
  const value = resolveToken(`[0,'hello',"hi\\""]`, noContext);
  assert(value.isArray);
  expect(value.type).toEqual("literal");
  expectTypeOf<Value[]>(value.value);
  expect(value.value.length).to.equal(3);
  expect(value.value[0]).toStrictEqual({
    type: "literal",
    isArray: false,
    value: 0,
  });
  expect(value.value[1]).toStrictEqual({
    type: "literal",
    isArray: false,
    value: "hello",
  });
  expect(value.value[2]).toStrictEqual({
    type: "literal",
    isArray: false,
    value: 'hi\\"',
  });
});

test("resolves basic variable", () => {
  const value1 = resolveToken(`num`, withContext);
  expect(value1).toStrictEqual({
    type: "literal",
    isArray: false,
    value: -1.01,
  });

  const value2 = resolveToken(`str`, withContext);
  expect(value2).toStrictEqual({
    type: "literal",
    isArray: false,
    value: `Hi12\\'\\"`,
  });
});

test("fails to resolve unknown values", () => {
  expect(() => resolveToken(`does_not_exist`, noContext)).toThrow(
    /variable.*not exist.*/,
  );
  expect(() => resolveToken(`does_not_exist.dne`, withContext)).toThrow(
    /object.*not exist.*/,
  );
  expect(() => resolveToken(`status.does_not_exist`, withContext)).toThrow(
    /variable.*not exist.*object.*/,
  );
});

test("fails on duplicate values", () => {
  expect(() => resolveToken(`duplicate`, withContext)).toThrow(
    /value.*multiple*.variable.*duplicate/,
  );
  expect(() => resolveToken(`name.dne`, withContext)).toThrow(
    /value.*multiple.*object.*name/,
  );
  expect(() => resolveToken(`status.duplicate`, withContext)).toThrow(
    /value.*multiple.*variable.*object.*duplicate/,
  );
});

test("resolves object variables", () => {
  const value1 = resolveToken(`status.num`, withContext);
  expect(value1).toStrictEqual({
    type: "status",
    isArray: false,
    value: -1.01,
  });

  const value2 = resolveToken(`status.str`, withContext);
  expect(value2).toStrictEqual({
    type: "status",
    isArray: false,
    value: `Hi12\\'\\"`,
  });
});
