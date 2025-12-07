const by2 = (a: number): number => {
  return a * 2;
};
const division = (a: number, b: number) => {
  if (b === 0) throw new Error("Can't divide by zero");
  return a / b;
};

const withLogging = <A extends (number | boolean)[], R>(
  fn: (...args: A) => R,
) => {
  return (...args: A): R | undefined => {
    try {
      console.log(`Logging function '${fn.name}' with params: ${args}`);
      return fn(...args);
    } catch (error: unknown) {
      if (error instanceof Error) {
        console.log("error.message:");
        console.log(error.message);
      }
      return undefined;
    }
  };
};

const loggedBy2 = withLogging(by2);
loggedBy2(1);
const loggedDivision = withLogging(division);
loggedDivision(1, 2);
loggedDivision(1, 0);
