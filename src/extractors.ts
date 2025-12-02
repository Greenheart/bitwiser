/**
 * Extract bits between specific positions from a number.
 *
 * This implementation is flexible and gives predictable results.
 *
 * @param num The number to operate on
 * @param start The start index of the binary digit (starting from the right)
 * @param end The end index of the binary digit (starting from the right)
 * @returns The resulting number made up of the extracted bits.
 */
export function extractBitsBetweenPositions(
  num: number,
  start: number,
  end: number,
) {
  const mask = (1 << (end - start)) - 1
  return (num >> start) & mask
}

/**
 * Extract bits between specific positions from a number.
 *
 * @param num The number to operate on.
 * @param position The start index of the binary digits (starting from the right).
 * @param bits The number of bits to extract.
 * @returns The resulting number made up of the extracted bits.
 */
export function extractBits(num: number, position: number, bits: number) {
  const mask = (1 << bits) - 1
  return (num >> position) & mask
}

/**
 * Extract bits starting from the right side of the binary number (the lowest positional values).
 *
 * @param num The number to operate on.
 * @param bits The number of bits to extract.
 * @returns The resulting number made up of the extracted bits.
 */
export function extractNBitsFromRight(num: number, bits: number) {
  return num & ((1 << bits) - 1)
}
