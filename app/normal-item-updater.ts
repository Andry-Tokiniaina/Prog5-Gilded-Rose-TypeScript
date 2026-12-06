
import type { Item } from './gilded-rose';
import type { ItemUpdater } from './item-updater';

const MIN_QUALITY = 0;

export class NormalItemUpdater implements ItemUpdater {
  update(item: Item): void {
    if (item.quality > MIN_QUALITY) {
      item.quality--;
    }

    item.sellIn--;

    if (item.sellIn < 0 && item.quality > MIN_QUALITY) {
      item.quality--;
    }
  }
}
