import filterSolveAST from "./filterSolveAST";
import parseTokens from "./parseTokens";
import typeCheck from "./typeCheck";
import type { ASTContext, FilterSpec } from "./types";

export function ASTFilterSolvesTrue(
  AST: FilterSpec,
  context: ASTContext,
): boolean {
  const resolvedAST = parseTokens(AST, context);
  if (!typeCheck(resolvedAST)) {
    return false;
  }
  return filterSolveAST(resolvedAST);
}
