import test, { suite, type TestContext } from 'node:test'
import {
  extractBits,
  extractBitsBetweenPositions,
  extractNBitsFromRight,
} from './extractors.ts'
import {} from './old.ts'
import { getBinaryString } from './utils.ts'
import { getBitLength } from './getBitLength.ts'

getBitLength

suite(extractBitsBetweenPositions.name, () => {
  test('should extract the leftmost bits of the number', (t: TestContext) => {
    t.assert.strictEqual(extractBitsBetweenPositions(0b100101, 3, 6), 0b100)
    t.assert.strictEqual(extractBitsBetweenPositions(0b100101, 2, 6), 0b1001)
    t.assert.strictEqual(extractBitsBetweenPositions(0b100101, 1, 6), 0b10010)

    t.assert.strictEqual(extractBitsBetweenPositions(0b10010100, 3, 8), 0b10010)

    t.assert.strictEqual(extractBitsBetweenPositions(0b10010100, 6, 8), 0b10)

    t.assert.strictEqual(
      extractBitsBetweenPositions(0b0011001010010110, 11, 16),
      0b00110,
    )
    t.assert.strictEqual(
      extractBitsBetweenPositions(0b0011001010010110, 8, 16),
      0b00110010,
    )
  })

  test('should extract the rightmost bits of the number', (t: TestContext) => {
    t.assert.strictEqual(extractBitsBetweenPositions(0b100101, 0, 1), 0b1)
    t.assert.strictEqual(extractBitsBetweenPositions(0b100101, 0, 3), 0b101)
    t.assert.strictEqual(extractBitsBetweenPositions(0b100101, 0, 6), 0b100101)
  })

  test('should extract bits in the middle of the number', (t: TestContext) => {
    t.assert.strictEqual(extractBitsBetweenPositions(0b10010100, 3, 7), 0b0010)
    t.assert.strictEqual(extractBitsBetweenPositions(0b10010100, 4, 6), 0b01)
    t.assert.strictEqual(extractBitsBetweenPositions(0b10010100, 4, 5), 0b1)

    t.assert.strictEqual(extractBitsBetweenPositions(0b10010100, 5, 7), 0b00)
  })

  test('should return 0 when no bits are extracted', (t: TestContext) => {
    t.assert.strictEqual(
      extractBitsBetweenPositions(0b10010100, 4, 4),
      0b0,
      'no bits extracted becuase start === end',
    )
    t.assert.strictEqual(
      extractBitsBetweenPositions(0b10010100, 0, 0),
      0b0,
      'no bits extracted becuase start === end',
    )
    t.assert.strictEqual(
      extractBitsBetweenPositions(0b10010100, 8, 8),
      0b0,
      'no bits extracted becuase start === end',
    )

    t.assert.strictEqual(
      extractBitsBetweenPositions(0b10010100, 12, 14),
      0b0,
      'no bits extracted becuase start and end are out of range',
    )
  })

  test('should handle realistic conditions', (t: TestContext) => {
    let remainingBits = 0b10011011
    let bitLength = getBitLength(remainingBits)

    t.assert.strictEqual(bitLength, 8)

    t.assert.strictEqual(
      extractBitsBetweenPositions(remainingBits, bitLength - 5, bitLength),
      0b10011,
    )
    t.assert.strictEqual(
      extractBitsBetweenPositions(remainingBits, 0, bitLength - 5),
      0b011,
    )
  })
})

suite(extractBits.name, () => {
  test('should extract N bits from the left side of the binary number', (t: TestContext) => {
    t.assert.strictEqual(extractBits(0b100101, 3, 3), 0b100)
    t.assert.strictEqual(extractBits(0b100101, 2, 4), 0b1001)
    t.assert.strictEqual(extractBits(0b100101, 1, 5), 0b10010)
    t.assert.strictEqual(extractBits(0b100101, 0, 6), 0b100101)

    t.assert.strictEqual(extractBits(0b100101, 0, 3), 0b101)

    t.assert.strictEqual(extractBits(0b10010100, 3, 8), 0b10010)
  })
})

suite(extractNBitsFromRight.name, () => {
  test('should extract N bits from the right of the binary number', (t: TestContext) => {
    t.assert.strictEqual(extractNBitsFromRight(0b100101, 1), 0b1)
    t.assert.strictEqual(extractNBitsFromRight(0b100111, 2), 0b11)
    t.assert.strictEqual(extractNBitsFromRight(0b100101, 3), 0b101)
    t.assert.strictEqual(extractNBitsFromRight(0b101101, 4), 0b1101)
    t.assert.strictEqual(extractNBitsFromRight(0b110101, 5), 0b10101)
    t.assert.strictEqual(extractNBitsFromRight(0b100101, 6), 0b100101)

    t.assert.strictEqual(extractNBitsFromRight(0b11110100, 3), 0b100)

    t.assert.strictEqual(
      getBinaryString(extractNBitsFromRight(0b11110100, 4), 4),
      '0100',
    )

    t.assert.strictEqual(extractNBitsFromRight(0b11110100, 4), 0b0100)
  })
})
