
import type { Item } from './gilded-rose';
import type { ItemUpdater } from './item-updater';

const MIN_QUALITY = 0;
const MAX_QUALITY = 50;

const FIRST_THRESHOLD = 11;
const SECOND_THRESHOLD = 6;

export class BackstagePassUpdater implements ItemUpdater {
  update(item: Item): void {
    if (item.quality < MAX_QUALITY) {
      item.quality++;

      if (item.sellIn < FIRST_THRESHOLD && item.quality < MAX_QUALITY) {
        item.quality++;
      }

      if (item.sellIn < SECOND_THRESHOLD && item.quality < MAX_QUALITY) {
        item.quality++;
      }
    }

    item.sellIn--;

    if (item.sellIn < 0) {
      item.quality = MIN_QUALITY;
    }
  }
}
