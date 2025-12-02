/**
 * Split a byte array into chunks of N bits per chunk.
 *
 * @param bytes The array filled with bytes.
 * @param nbits The desired bits per number.
 * @returns A new array with N bit numbers.
 */
export function bitwiseSplitBytesToNBitChunks(bytes: number[], nbits: number) {
  if ((bytes.length * 8) % nbits !== 0) {
    throw new Error(`The number of bytes must be evenly divisible by ${nbits}`)
  }

  let count = 0
  let total = 0
  let result = []

  while (true) {
    if (nbits <= count) {
      // We have enough bits to be able to add to the result
      count -= nbits
      result.push(total >> count)
      total &= (1 << count) - 1
    } else if (bytes.length) {
      // Grab the next 8 bits from the bytes array
      count += 8
      total <<= 8
      total += bytes.shift()!
    } else {
      return result
    }
  }
}
