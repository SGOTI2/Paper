import type {
  ASTContext,
  FilterSpec,
  ResolvedFilterSpec,
  Value,
} from "./types";

const arrayRegex = /\[(.*)\]/;

function resolveToken(value: string, context: ASTContext): Value {
  // Handle arrays
  const possibleArray = value.match(arrayRegex);

  if (possibleArray?.[0] && possibleArray.groups) {
    const internalResolved = possibleArray.groups[0]
      .split(",")
      .map((nextValue) => resolveToken(nextValue.trim(), context));
    return {
      type: "literal",
      isArray: true,
      value: internalResolved,
    };
  }

  // Test if the token is a object
  const brokenValue = value.split(".");
  if (brokenValue.length === 0) { // No Value
    return {
      type: "literal",
      isArray: false,
      value: "",
    };
  } else if (brokenValue.length > 2) { // More than 1 dot (we don't support nested objects)
    throw SyntaxError(`Value is not allowed, too many dots: "${value}"`);
  } else if (brokenValue.length === 1) { // No dot, but there is a value, see if its a variable
    const proposedVariableName = brokenValue[0];
    const possibleVariables = context.vars.filter(
      (var_) => var_.name === proposedVariableName,
    );

    if (possibleVariables.length === 0) { // Not a variable? Use it as a literal
      return {
        type: "literal",
        isArray: false,
        value: value,
      };
    } else if (possibleVariables.length > 1) {
      throw SyntaxError(`This value can match multiple variables: "${value}"`);
    }

    return {
      type: "literal",
      isArray: false,
      value: possibleVariables[0].value,
    }; 
  }

  // Match to the correct object provided by context
  const [ proposedObjectName, proposedObjectKey ] = brokenValue;
  const possibleObjects = context.objects.filter(
    (obj) => obj.name === proposedObjectName,
  );

  if (possibleObjects.length === 0) { // No matches for context, use a literal, could maybe throw an error in the future
    return {
      type: "literal",
      isArray: false,
      value: value,
    };
  } else if (possibleObjects.length > 1) {
    throw SyntaxError(`This value can match multiple objects: "${value}"`);
  }

  // Search for the key (variable name) in the object
  const possibleVariables = possibleObjects[0].options.filter((var_) => var_.name === proposedObjectKey)
  if (possibleVariables.length === 0) { // Not on the object? Use as a literal, could maybe throw an error in the future
    return {
      type: "literal",
      isArray: false,
      value: value,
    };
  } else if (possibleVariables.length > 1) {
    throw SyntaxError(`This value can match multiple variables under the object "${possibleObjects}": "${value}"`);
  }

  return {
    type: possibleObjects[0].name,
    isArray: false,
    value: possibleVariables[0].value,
  }; 
}

export default function parseTokens(
  filterSpec: FilterSpec,
  context: ASTContext,
  depth: number = 0,
): ResolvedFilterSpec {
  if (depth > 100) {
    throw RangeError("FilterSpec depth is > 100, this is over the limit");
  }

  if (filterSpec.type === "group") {
    if (filterSpec.children.length > 100) {
      throw RangeError("FilterSpec child length > 100, this is over the limit");
    }

    const childResolvedFilterSpecs = filterSpec.children.map((filterSpec) =>
      parseTokens(filterSpec, context, depth + 1),
    );

    return {
      type: "group",
      logic: filterSpec.logic,
      children: childResolvedFilterSpecs,
    };
  }
  
  const fieldResolved = resolveToken(filterSpec.field, context);
  const valueResolved = resolveToken(filterSpec.value, context);

  return {
    type: "condition",
    field: fieldResolved,
    op: filterSpec.op,
    value: valueResolved
  }
}
