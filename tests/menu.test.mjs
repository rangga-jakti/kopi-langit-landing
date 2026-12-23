import { test } from 'node:test'
import assert from 'node:assert/strict'
import { menuCategories } from '../src/lib/menu.ts'

test('menu has three categories, each with items', () => {
  assert.equal(menuCategories.length, 3)
  for (const category of menuCategories) {
    assert.ok(category.name)
    assert.ok(category.items.length > 0, category.name)
  }
})

test('every item has a unique name and a formatted rupiah price', () => {
  const names = menuCategories.flatMap((c) => c.items.map((i) => i.name))
  assert.equal(new Set(names).size, names.length)
  for (const category of menuCategories) {
    for (const item of category.items) {
      assert.match(item.price, /^Rp\d{2}\.000$/, item.name)
      assert.ok(item.desc, item.name)
      assert.equal(typeof item.hot, 'boolean', item.name)
    }
  }
})
