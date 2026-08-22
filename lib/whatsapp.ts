import { formatNaira } from "./format";
import type { FulfillmentType } from "@/types/database";

interface WhatsAppOrderParams {
  customerName: string;
  productName: string;
  colour?: string | null;
  quantity: number;
  unitPrice: number;
  subtotal: number;
  fulfillment: FulfillmentType;
  deliveryAddress?: string;
  notes?: string;
}

export function buildOrderMessage(params: WhatsAppOrderParams): string {
  const {
    customerName,
    productName,
    colour,
    quantity,
    unitPrice,
    subtotal,
    fulfillment,
    deliveryAddress,
    notes,
  } = params;

  const lines = [
    "Hello Syd,",
    "",
    "I'd like to place an order from the Syd Braids shop.",
    "",
    `Name: ${customerName || "-"}`,
    "",
    `Product: ${productName}`,
    "",
    `Colour: ${colour || "-"}`,
    "",
    `Quantity: ${quantity}`,
    "",
    `Unit price: ${formatNaira(unitPrice)}`,
    "",
    `Subtotal: ${formatNaira(subtotal)}`,
    "",
    `Fulfillment: ${fulfillment === "delivery" ? "Delivery" : "Pickup"}`,
    "",
    `Delivery address: ${fulfillment === "delivery" ? deliveryAddress || "-" : "N/A"}`,
    `Notes: ${notes || "-"}`,
    "",
    "I've submitted this order through the Syd Braids website.",
    "",
    "Thank you.",
  ];

  return lines.join("\n");
}

export function buildWaLink(phoneNumber: string, message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${phoneNumber}?text=${encoded}`;
}
