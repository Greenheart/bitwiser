/**
 * Format a number in binary, padding the start with zeroes up until a given length.
 *
 * Useful for debugging to make it easier to compare binary numbers.
 *
 * @param num Number to format in padded binary form.
 * @param length The max length. If the original binary string is shorter, leading zeroes will be added.
 * @returns Formatted binary number which always has the specified length.
 */
export function getBinaryString(num: number, length: number) {
  return num.toString(2).padStart(length, '0')
}
