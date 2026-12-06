
import type { ItemUpdater } from './item-updater';
import { NormalItemUpdater } from './normal-item-updater';
import { AgedBrieUpdater } from './aged-brie-updater';
import { BackstagePassUpdater } from './backstage-pass-updater';
import { SulfurasUpdater } from './sulfuras-updater';
import { ConjuredItemUpdater } from './conjured-item-updater';

const AGED_BRIE = 'Aged Brie';
const BACKSTAGE_PASS = 'Backstage passes to a TAFKAL80ETC concert';
const SULFURAS = 'Sulfuras, Hand of Ragnaros';
const CONJURED_PREFIX = 'Conjured';

export class Item {
  name: string;
  sellIn: number;
  quality: number;

  constructor(name, sellIn, quality) {
    this.name = name;
    this.sellIn = sellIn;
    this.quality = quality;
  }
}

export class GildedRose {
  items: Array<Item>;

  constructor(items = [] as Array<Item>) {
    this.items = items;
  }

  updateQuality() {
    for (const item of this.items) {
      const updater = this.getUpdater(item);
      updater.update(item);
    }

    return this.items;
  }

  private getUpdater(item: Item): ItemUpdater {
    switch (item.name) {
      case AGED_BRIE:
        return new AgedBrieUpdater();

      case BACKSTAGE_PASS:
        return new BackstagePassUpdater();

      case SULFURAS:
        return new SulfurasUpdater();

      default:
        if (item.name.startsWith(CONJURED_PREFIX)) {
          return new ConjuredItemUpdater();
        }

        return new NormalItemUpdater();
    }
  }
}
