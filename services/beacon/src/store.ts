import { FieldValue, Firestore } from "@google-cloud/firestore";
import type { CounterStore, Hit } from "./beacon.js";

// One document per UTC day in `counters`:
//   { pageview: { "en|/en/": 12, ... }, cta_click: { ... }, total: { pageview: 12 } }
// Nothing else is ever written. Keys contain no dots, so set() with merge treats
// them as literal field names.
export class FirestoreStore implements CounterStore {
  private readonly db: Firestore;
  constructor(private readonly collection: string = "counters") {
    this.db = new Firestore();
  }

  async increment(day: string, hit: Hit): Promise<void> {
    const key = `${hit.lang}|${hit.path}`;
    await this.db
      .collection(this.collection)
      .doc(day)
      .set(
        {
          [hit.event]: { [key]: FieldValue.increment(1) },
          total: { [hit.event]: FieldValue.increment(1) },
        },
        { merge: true },
      );
  }
}
