/**
 * Basic implementation to turn bytes into N bit chunks.
 *
 * Uses strings, arrays and function calls, instead of bitwise operators.
 *
 * @param bytes The array filled with bytes.
 * @param nbits The desired bits per number.
 * @returns A new array with N bit numbers.
 */
export function splitBytesToNBitChunksViaStrings(
  bytes: number[],
  nbits: number,
) {
  if ((bytes.length * 8) % nbits !== 0) {
    throw new Error(`The number of bytes must be evenly divisible by ${nbits}`)
  }

  const allBits = bytes.map((n) => n.toString(2).padStart(8, '0')).join('')
  const numbers = []

  for (let i = 0; i < allBits.length; i += nbits) {
    numbers.push(allBits.slice(i, i + nbits))
  }

  return numbers.map((n) => Number('0b' + n))
}
