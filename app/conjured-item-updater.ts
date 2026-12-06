
import type { Item } from './gilded-rose';
import type { ItemUpdater } from './item-updater';

const MIN_QUALITY = 0;
const DEGRADATION_RATE = 2;

export class ConjuredItemUpdater implements ItemUpdater {
  update(item: Item): void {
    // Un objet Conjured perd 2 points de qualité par jour.
    item.quality -= DEGRADATION_RATE;

    // Après expiration, la dégradation est doublée.
    item.sellIn--;

    if (item.sellIn < 0) {
      item.quality -= DEGRADATION_RATE;
    }

    // La qualité ne peut jamais être négative.
    if (item.quality < MIN_QUALITY) {
      item.quality = MIN_QUALITY;
    }
  }
}
