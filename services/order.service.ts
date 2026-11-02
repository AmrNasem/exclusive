import { ShippingAddress } from "@/lib/commerce/shipping-schema";
import { fetchProductById } from "./product.service";

export async function submitOrder({
  address,
  paymentMethod,
  orderItems,
}: {
  address: ShippingAddress;
  paymentMethod: "bank" | "cash";
  orderItems: { productId: string; quantity: number }[];
}) {
  // Implementation for submitting order

  // Dummy request
  const res = await fetchProductById("2");
  if (res.error) throw new Error(res.message);
  console.log(address, paymentMethod, orderItems);
  return res.data;
}
