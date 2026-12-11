import { assert, describe, expect, expectTypeOf, it } from "vitest";
import { resolveToken } from "../parseTokens";
import type { ASTContext, Value } from "../types";

const noContext: ASTContext = {
  vars: [],
  objects: [],
};

const withContext: ASTContext = {
  vars: [
    { name: "duplicate", value: 0 },
    { name: "duplicate", value: 0 },
    { name: "num", value: -1.01 },
    { name: "str", value: `Hi12\\'\\"` },
  ],
  objects: [
    {
      name: "status",
      options: [
        { name: "duplicate", value: 0 },
        { name: "duplicate", value: 0 },
        { name: "num", value: -1.01 },
        { name: "str", value: `Hi12\\'\\"` },
      ],
    },
    { name: "name", options: [] },
    { name: "name", options: [] },
  ],
};

function literal(value: string | number | null): Value {
  return { type: "literal", isArray: false, value };
}

describe("resolveToken - number literals", () => {
  it("resolves zero", () => {
    expect(resolveToken("0", noContext)).toStrictEqual(literal(0));
  });

  it("resolves negative integers", () => {
    expect(resolveToken("-155", noContext)).toStrictEqual(literal(-155));
  });

  it("resolves floating point numbers", () => {
    expect(resolveToken("-1.999243", noContext)).toStrictEqual(
      literal(-1.999243),
    );
  });

  it("resolves a number even when trailing junk follows it", () => {
    expect(resolveToken("-1245.6789...", noContext)).toStrictEqual(
      literal(-1245.6789),
    );
    expect(resolveToken("-1245.6789..[..*{}].]", noContext)).toStrictEqual(
      literal(-1245.6789),
    );
  });
});

describe("resolveToken - string literals", () => {
  it("resolves double-quoted strings", () => {
    expect(resolveToken(`"Hi"`, noContext)).toStrictEqual(literal("Hi"));
  });

  it("resolves single-quoted strings", () => {
    expect(resolveToken(`'BoJ0ur'`, noContext)).toStrictEqual(
      literal("BoJ0ur"),
    );
  });

  it("resolves escaped characters inside strings", () => {
    expect(resolveToken(`'\\'""\\''`, noContext)).toStrictEqual(
      literal(`\\'""\\'`),
    );
  });

  it("keeps digits as a string when quoted", () => {
    expect(resolveToken(`'0'`, noContext)).toStrictEqual(literal("0"));
  });

  it("keeps bracket content as a string when quoted", () => {
    expect(resolveToken(`'[...]'`, noContext)).toStrictEqual(literal("[...]"));
  });
});

describe("resolveToken - arrays", () => {
  it("resolves arrays of mixed literals and preserves element order", () => {
    const value = resolveToken(`[0,'hello',"hi\\""]`, noContext);
    assert(value.isArray);
    expect(value.type).toEqual("literal");
    expectTypeOf<Value[]>(value.value);
    expect(value.value).toStrictEqual([
      literal(0),
      literal("hello"),
      literal('hi\\"'),
    ]);
  });
});

describe("resolveToken - variables", () => {
  it("resolves a numeric variable", () => {
    expect(resolveToken(`num`, withContext)).toStrictEqual(literal(-1.01));
  });

  it("resolves a string variable", () => {
    expect(resolveToken(`str`, withContext)).toStrictEqual(
      literal(`Hi12\\'\\"`),
    );
  });
});

describe("resolveToken - object variables", () => {
  it("resolves a numeric option on a maintained object as its object type", () => {
    const value = resolveToken(`status.num`, withContext);
    expect(value).toStrictEqual({
      type: "status",
      isArray: false,
      value: -1.01,
    });
  });

  it("resolves a string option on a maintained object as its object type", () => {
    const value = resolveToken(`status.str`, withContext);
    expect(value).toStrictEqual({
      type: "status",
      isArray: false,
      value: `Hi12\\'\\"`,
    });
  });
});

describe("resolveToken - error handling", () => {
  it("throws a SyntaxError for an unknown variable", () => {
    expect(() => resolveToken(`does_not_exist`, noContext)).toThrow(
      /variable.*not exist.*/,
    );
  });

  it("throws a SyntaxError for an unknown object", () => {
    expect(() => resolveToken(`does_not_exist.dne`, withContext)).toThrow(
      /object.*not exist.*/,
    );
  });

  it("throws a SyntaxError for an unknown option under an object", () => {
    expect(() => resolveToken(`status.does_not_exist`, withContext)).toThrow(
      /variable.*not exist.*object.*/,
    );
  });

  it("throws a SyntaxError when a variable name is duplicated", () => {
    expect(() => resolveToken(`duplicate`, withContext)).toThrow(
      /value.*multiple*.variable.*duplicate/,
    );
  });

  it("throws a SyntaxError when an object name is duplicated", () => {
    expect(() => resolveToken(`name.dne`, withContext)).toThrow(
      /value.*multiple.*object.*name/,
    );
  });

  it("throws a SyntaxError when an object option name is duplicated", () => {
    expect(() => resolveToken(`status.duplicate`, withContext)).toThrow(
      /value.*multiple.*variable.*object.*duplicate/,
    );
  });

  it("throws a SyntaxError when too many dots are used", () => {
    expect(() => resolveToken(`a.b.c`, withContext)).toThrow(SyntaxError);
  });
});
