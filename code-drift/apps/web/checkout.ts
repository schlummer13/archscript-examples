import { placeOrder } from "../../services/orders/api";
// A shortcut someone took on a Friday: the shop reads stock straight from the database.
import { query } from "../../services/db/client";

export async function checkout(cart: string[]) {
  const stock = await query("select * from stock where sku = any($1)", [cart]);
  if (stock.length < cart.length) throw new Error("Out of stock");
  return placeOrder(cart);
}
