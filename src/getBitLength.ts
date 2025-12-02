/**
 * Calculate the number of bits (binary digits) in a given number.
 *
 * @param num The number
 * @returns The number of bits
 */
export function getBitLength(num: number) {
  let bits = 0
  let remaining = num < 0 ? -num : num
  for (bits; remaining !== 0; bits++) {
    remaining >>= 1
  }
  return num === 0 ? 1 : bits
}
