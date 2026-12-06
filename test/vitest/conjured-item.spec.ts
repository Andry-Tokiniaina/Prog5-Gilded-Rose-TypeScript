import { Item, GildedRose } from '@/gilded-rose';
import { describe, it, expect } from 'vitest';

describe('Conjured items', () => {
  it.each([
    {
      description: 'decreases quality by 2 before expiration',
      sellIn: 5,
      quality: 10,
      expectedSellIn: 4,
      expectedQuality: 8,
    },
    {
      description: 'decreases quality by 4 after expiration',
      sellIn: 0,
      quality: 10,
      expectedSellIn: -1,
      expectedQuality: 6,
    },
    {
      description: 'does not decrease quality below 0',
      sellIn: 5,
      quality: 1,
      expectedSellIn: 4,
      expectedQuality: 0,
    },
    {
      description: 'does not decrease quality below 0 after expiration',
      sellIn: 0,
      quality: 3,
      expectedSellIn: -1,
      expectedQuality: 0,
    },
    {
      description: 'decreases quality by 2 when quality is 2',
      sellIn: 5,
      quality: 2,
      expectedSellIn: 4,
      expectedQuality: 0,
    },
    {
      description: 'decreases quality by 4 when quality is 4 after expiration',
      sellIn: 0,
      quality: 4,
      expectedSellIn: -1,
      expectedQuality: 0,
    },
    {
      description: 'continues decreasing quality after expiration',
      sellIn: -1,
      quality: 10,
      expectedSellIn: -2,
      expectedQuality: 6,
    },
    {
      description: 'recognizes any item whose name starts with Conjured',
      sellIn: 5,
      quality: 10,
      expectedSellIn: 4,
      expectedQuality: 8,
      name: 'Conjured Sword',
    },
    {
      description: 'does not recognize Conjured in the middle of a name',
      sellIn: 5,
      quality: 10,
      expectedSellIn: 4,
      expectedQuality: 9,
      name: 'Super Conjured Sword',
    },
    {
      description: 'does not decrease quality below 0 when already at 0',
      sellIn: 5,
      quality: 0,
      expectedSellIn: 4,
      expectedQuality: 0,
    },
  ])('$description', ({
    sellIn,
    quality,
    expectedSellIn,
    expectedQuality,
    name = 'Conjured Mana Cake',
  }) => {
    const item = new Item(name, sellIn, quality);
    const gildedRose = new GildedRose([item]);

    const items = gildedRose.updateQuality();

    expect(items[0].sellIn).toBe(expectedSellIn);
    expect(items[0].quality).toBe(expectedQuality);
  });
});
