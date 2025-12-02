import test, { suite, type TestContext } from 'node:test'
import { splitBytesToNBitChunksViaStrings } from './splitBytesToNBitChunksViaStrings.ts'

suite.only(splitBytesToNBitChunksViaStrings.name, () => {
  test('should return expected binary 5 bit numbers for 5 bytes (40 bits)', (t: TestContext) => {
    const bytes = [0b00100100, 0b10010011, 0b11011000, 0b00101100, 0b11010010]
    const expected = [
      0b00100, 0b10010, 0b01001, 0b11101, 0b10000, 0b01011, 0b00110, 0b10010,
    ]

    const result = splitBytesToNBitChunksViaStrings(bytes, 5)

    t.assert.strictEqual(result.length, 8)
    t.assert.deepStrictEqual(result, expected)
  })

  test('should return expected binary 5 bit numbers for 15 bytes (120 bits)', (t: TestContext) => {
    // 75,43,32,255,45,234,225,119,40,73,232,210,152,24,182
    const bytes = [
      0b01001011, 0b00101011, 0b00100000, 0b11111111, 0b00101101, 0b11101010,
      0b11100001, 0b01110111, 0b00101000, 0b01001001, 0b11101000, 0b11010010,
      0b10011000, 0b00011000, 0b10110110,
    ]
    const expected = [
      0b01001, 0b01100, 0b10101, 0b10010, 0b00001, 0b11111, 0b11001, 0b01101,
      0b11101, 0b01011, 0b10000, 0b10111, 0b01110, 0b01010, 0b00010, 0b01001,
      0b11101, 0b00011, 0b01001, 0b01001, 0b10000, 0b00110, 0b00101, 0b10110,
    ]
    const result = splitBytesToNBitChunksViaStrings(bytes, 5)
    t.assert.strictEqual(result.length, 24)
    t.assert.deepStrictEqual(result, expected)
  })

  test('should throw an error for input byte arrays of the wrong length', (t: TestContext) => {
    const fourBytes = [0b00100100, 0b10010011, 0b11011000, 0b00101100]
    t.assert.throws(() => {
      splitBytesToNBitChunksViaStrings(fourBytes, 5)
    })
    t.assert.doesNotThrow(() => {
      splitBytesToNBitChunksViaStrings(fourBytes, 4)
    })
    t.assert.doesNotThrow(() => {
      splitBytesToNBitChunksViaStrings(fourBytes, 8)
    })

    const threeBytes = [0b00100100, 0b10010011, 0b11011000]
    t.assert.throws(() => {
      splitBytesToNBitChunksViaStrings(threeBytes, 5)
    })
    t.assert.doesNotThrow(() => {
      splitBytesToNBitChunksViaStrings(threeBytes, 3)
    })
  })
})
