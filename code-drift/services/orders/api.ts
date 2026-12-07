import { query } from "../db/client";

export async function placeOrder(cart: string[]) {
  return query("insert into orders (items) values ($1) returning id", [cart]);
}
