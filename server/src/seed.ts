import { readFileSync } from "node:fs";
import { db } from "./db";

const orders = JSON.parse(
  readFileSync(new URL("../orders.json", import.meta.url), "utf8")
);

const insert = db.prepare(`
  INSERT INTO orders VALUES (@reference, @customerName, @email, @service,
    @receivedOn, @stage, @stageSince, @neededBy, @heldFrom, @holdReason)
`);

db.transaction(() => {
  db.exec("DELETE FROM history; DELETE FROM orders;");
  for (const o of orders) {
    insert.run({ ...o, email: o.email.trim().toLowerCase() });
  }
})();

console.log(`Loaded ${orders.length} orders`);