
export function range(start, end, step = 1) {
  const output = [];

  // TODO
  //  implement a range function

  // If only 1 argument is passed in the range function
  if (end === undefined) {
    end = start;
    start = 0;
  }

  for (let i = start; i < end; i += step) {
    output.push(i);
  }

  return output;
}
