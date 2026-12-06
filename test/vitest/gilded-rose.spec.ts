
import { describe, it, expect } from 'vitest';
import { Item, GildedRose } from '@/gilded-rose';

describe('Gilded Rose', () => {
  const testCases = [
    // Normal items
    {
      description: 'Normal item loses one quality point',
      name: 'Normal Item',
      sellIn: 5,
      quality: 10,
      expectedSellIn: 4,
      expectedQuality: 9,
    },
    {
      description: 'Normal item quality cannot go below zero',
      name: 'Normal Item',
      sellIn: 5,
      quality: 1,
      expectedSellIn: 4,
      expectedQuality: 0,
    },
    {
      description: 'Normal item with zero quality stays at zero',
      name: 'Normal Item',
      sellIn: 5,
      quality: 0,
      expectedSellIn: 4,
      expectedQuality: 0,
    },
    {
      description: 'Normal item degrades twice after expiration',
      name: 'Normal Item',
      sellIn: -1,
      quality: 10,
      expectedSellIn: -2,
      expectedQuality: 8,
    },
    {
      description: 'Normal item degrades twice on expiration day',
      name: 'Normal Item',
      sellIn: 0,
      quality: 10,
      expectedSellIn: -1,
      expectedQuality: 8,
    },
    {
      description: 'Normal item sellIn decreases even with zero quality',
      name: 'Normal Item',
      sellIn: 0,
      quality: 0,
      expectedSellIn: -1,
      expectedQuality: 0,
    },

    // Aged Brie
    {
      description: 'Aged Brie increases in quality',
      name: 'Aged Brie',
      sellIn: 5,
      quality: 10,
      expectedSellIn: 4,
      expectedQuality: 11,
    },
    {
      description: 'Aged Brie quality cannot exceed fifty',
      name: 'Aged Brie',
      sellIn: 5,
      quality: 50,
      expectedSellIn: 4,
      expectedQuality: 50,
    },
    {
      description: 'Aged Brie reaches fifty from forty-nine',
      name: 'Aged Brie',
      sellIn: 5,
      quality: 49,
      expectedSellIn: 4,
      expectedQuality: 50,
    },
    {
      description: 'Aged Brie increases twice after expiration',
      name: 'Aged Brie',
      sellIn: -1,
      quality: 10,
      expectedSellIn: -2,
      expectedQuality: 12,
    },
    {
      description: 'Aged Brie sellIn decreases',
      name: 'Aged Brie',
      sellIn: 0,
      quality: 10,
      expectedSellIn: -1,
      expectedQuality: 12,
    },

    // Backstage passes
    {
      description: 'Backstage passes increase by one when more than ten days remain',
      name: 'Backstage passes to a TAFKAL80ETC concert',
      sellIn: 11,
      quality: 10,
      expectedSellIn: 10,
      expectedQuality: 11,
    },
    {
      description: 'Backstage passes increase by two at ten days',
      name: 'Backstage passes to a TAFKAL80ETC concert',
      sellIn: 10,
      quality: 10,
      expectedSellIn: 9,
      expectedQuality: 12,
    },
    {
      description: 'Backstage passes increase by two at six days',
      name: 'Backstage passes to a TAFKAL80ETC concert',
      sellIn: 6,
      quality: 10,
      expectedSellIn: 5,
      expectedQuality: 12,
    },
    {
      description: 'Backstage passes increase by three at five days',
      name: 'Backstage passes to a TAFKAL80ETC concert',
      sellIn: 5,
      quality: 10,
      expectedSellIn: 4,
      expectedQuality: 13,
    },
    {
      description: 'Backstage passes increase by three at one day',
      name: 'Backstage passes to a TAFKAL80ETC concert',
      sellIn: 1,
      quality: 10,
      expectedSellIn: 0,
      expectedQuality: 13,
    },
    {
      description: 'Backstage passes become worthless on expiration day',
      name: 'Backstage passes to a TAFKAL80ETC concert',
      sellIn: 0,
      quality: 10,
      expectedSellIn: -1,
      expectedQuality: 0,
    },
    {
      description: 'Backstage passes remain worthless after expiration',
      name: 'Backstage passes to a TAFKAL80ETC concert',
      sellIn: -1,
      quality: 10,
      expectedSellIn: -2,
      expectedQuality: 0,
    },
    {
      description: 'Backstage passes quality cannot exceed fifty',
      name: 'Backstage passes to a TAFKAL80ETC concert',
      sellIn: 5,
      quality: 49,
      expectedSellIn: 4,
      expectedQuality: 50,
    },
    {
      description: 'Backstage passes quality remains fifty when already capped',
      name: 'Backstage passes to a TAFKAL80ETC concert',
      sellIn: 5,
      quality: 50,
      expectedSellIn: 4,
      expectedQuality: 50,
    },

    // Sulfuras
    {
      description: 'Sulfuras quality never changes',
      name: 'Sulfuras, Hand of Ragnaros',
      sellIn: 5,
      quality: 80,
      expectedSellIn: 5,
      expectedQuality: 80,
    },
    {
      description: 'Sulfuras sellIn never decreases',
      name: 'Sulfuras, Hand of Ragnaros',
      sellIn: 0,
      quality: 80,
      expectedSellIn: 0,
      expectedQuality: 80,
    },
    {
      description: 'Sulfuras remains unchanged after expiration',
      name: 'Sulfuras, Hand of Ragnaros',
      sellIn: -1,
      quality: 80,
      expectedSellIn: -1,
      expectedQuality: 80,
    },
    {
      description: 'Sulfuras quality remains unchanged regardless of its value',
      name: 'Sulfuras, Hand of Ragnaros',
      sellIn: 5,
      quality: 42,
      expectedSellIn: 5,
      expectedQuality: 42,
    },
  ];

  it.each(testCases)(
    '$description',
    ({ name, sellIn, quality, expectedSellIn, expectedQuality }) => {
      const item = new Item(name, sellIn, quality);
      const gildedRose = new GildedRose([item]);

      const items = gildedRose.updateQuality();

      expect(items[0].sellIn).toBe(expectedSellIn);
      expect(items[0].quality).toBe(expectedQuality);
    }
  );

  // Multiple items
  it('updates all items in the inventory', () => {
    const items = [
      new Item('Normal Item', 5, 10),
      new Item('Aged Brie', 5, 10),
    ];

    const gildedRose = new GildedRose(items);
    gildedRose.updateQuality();

    expect(items[0].quality).toBe(9);
    expect(items[1].quality).toBe(11);
  });

  it('returns the updated inventory', () => {
    const items = [new Item('Normal Item', 5, 10)];
    const gildedRose = new GildedRose(items);

    const result = gildedRose.updateQuality();

    expect(result).toEqual(items);
  });

  it('handles an empty inventory', () => {
    const gildedRose = new GildedRose([]);

    expect(gildedRose.updateQuality()).toEqual([]);
  });
});
