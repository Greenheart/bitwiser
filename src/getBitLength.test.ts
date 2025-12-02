import test, { suite, type TestContext } from 'node:test'
import { getBitLength } from './getBitLength.ts'

suite(getBitLength.name, () => {
  test('should correctly calculate bit length', (t: TestContext) => {
    t.assert.strictEqual(getBitLength(0b100101), 6)
    t.assert.strictEqual(getBitLength(0b10010), 5)
    t.assert.strictEqual(getBitLength(0b1001), 4)
    t.assert.strictEqual(getBitLength(0b10010101), 8)
    t.assert.strictEqual(getBitLength(0b0), 1, '0 should count as 1 digit')
  })
})
