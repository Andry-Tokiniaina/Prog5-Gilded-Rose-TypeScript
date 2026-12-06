
import type { Item } from './gilded-rose';
import type { ItemUpdater } from './item-updater';

const MAX_QUALITY = 50;

export class AgedBrieUpdater implements ItemUpdater {
  update(item: Item): void {
    if (item.quality < MAX_QUALITY) {
      item.quality++;
    }

    item.sellIn--;

    if (item.sellIn < 0 && item.quality < MAX_QUALITY) {
      item.quality++;
    }
  }
}
