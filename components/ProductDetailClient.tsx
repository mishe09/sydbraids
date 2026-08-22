// "use client";

// import { useState, useTransition } from "react";
// import { formatNaira, stockLabel } from "@/lib/format";
// import { buildOrderMessage, buildWaLink } from "@/lib/whatsapp";
// import { createOrder } from "@/app/actions/orders";
// import ProductGallery from "./ProductGallery";
// import QuantityStepper from "./QuantityStepper";
// import FulfillmentPicker from "./FulfillmentPicker";
// import RelatedStyles from "./RelatedStyles";
// import type {
//   FulfillmentType,
//   ProductWithMedia,
//   RelatedStyle,
// } from "@/types/database";

// const BUSINESS_ID = process.env.NEXT_PUBLIC_BUSINESS_ID!;
// const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER!;

// export default function ProductDetailClient({
//   product,
//   relatedStyles,
// }: {
//   product: ProductWithMedia;
//   relatedStyles: RelatedStyle[];
// }) {
//   const [quantity, setQuantity] = useState(1);
//   const [fulfillment, setFulfillment] = useState<FulfillmentType>("pickup");
//   const [address, setAddress] = useState("");
//   const [area, setArea] = useState("");
//   const [deliveryNote, setDeliveryNote] = useState("");
//   const [customerName, setCustomerName] = useState("");
//   const [customerPhone, setCustomerPhone] = useState("");
//   const [isPending, startTransition] = useTransition();
//   const [error, setError] = useState<string | null>(null);

//   const isOutOfStock = product.stock_status === "out_of_stock";
//   const subtotal = product.price * quantity;

//   const stockClass =
//     product.stock_status === "out_of_stock"
//       ? "text-wine border-wine"
//       : product.stock_status === "low_stock"
//         ? "text-copper border-copper"
//         : "text-[#3E6B4A] border-[#3E6B4A]";


//   function handleSubmit() {
//     setError(null);

//     if (!customerName.trim() || !customerPhone.trim()) {
//       setError("Please add your name and WhatsApp number first.");
//       return;
//     }
//     if (fulfillment === "delivery" && !address.trim()) {
//       setError("Please add a delivery address, or switch to pickup.");
//       return;
//     }

//     startTransition(async () => {
//       const result = await createOrder({
//         business_id: BUSINESS_ID,
//         customer_name: customerName,
//         whatsapp_number: customerPhone,
//         fulfillment_type: fulfillment,
//         delivery_address: fulfillment === "delivery" ? address : undefined,
//         delivery_area: fulfillment === "delivery" ? area : undefined,
//         delivery_note: fulfillment === "delivery" ? deliveryNote : undefined,
//         total_amount: subtotal,
//         wants_braiding: false,
//         requested_service_id: null,
//         preferred_appointment_date: null,
//         items: [
//           {
//             product_id: product.id,
//             product_name_snapshot: product.name,
//             unit_price: product.price,
//             quantity,
//             line_total: subtotal,
//           },
//         ],
//       });

//       if (!result.success) {
//         setError(result.error);
//         return;
//       }

//       const message = buildOrderMessage({
//         customerName,
//         productName: product.name,
//         colour: product.colour,
//         quantity,
//         unitPrice: product.price,
//         subtotal,
//         fulfillment,
//         deliveryAddress: address,
//       });

//       window.location.href = buildWaLink(WHATSAPP_NUMBER, message);
//     });
//   }

//   return (
//     <div className="max-w-7xl mx-auto md:px-8 lg:px-10 md:pt-8 md:grid md:grid-cols-2 md:gap-12 lg:gap-16 md:items-start">
//       <div className="md:sticky md:top-24">
//         <ProductGallery media={product.product_media} productName={product.name} />
//       </div>

//       {/* Everything below is column two on desktop — kept in one wrapper so it stacks under the gallery on mobile and sits beside it on desktop */}
//       <div>
//         <div className="px-5 pt-1.5 md:px-0 md:pt-0">
//           <div className="eyebrow">{product.category ?? "Curly Extension"}</div>
//           <h1 className="font-display font-semibold text-[26px] md:text-3xl mt-1">{product.name}</h1>
//           <div className="flex items-center justify-between mt-2.5">
//             <span className="font-mono font-bold text-xl">{formatNaira(product.price)}</span>
//             <span className={`font-mono text-[10.5px] uppercase tracking-wide font-bold px-2.5 py-1 border ${stockClass}`}>
//               {stockLabel(product.stock_status)}
//             </span>
//           </div>
//           <div className="flex items-center gap-1.5 mt-2.5">
//             <span
//               className="w-3 h-3 rounded-full border border-ink/25"
//               style={{ background: product.colour_hex ?? "#999" }}
//             />
//             <span className="text-[12.5px] text-soft">{product.colour}</span>
//           </div>
//         </div>

//         {isOutOfStock ? (
//           <div className="mx-5 md:mx-0 mt-6 border border-wine p-4">
//             <p className="text-sm font-semibold text-wine">This colour is currently out of stock.</p>
//             <a
//               href={buildWaLink(
//                 WHATSAPP_NUMBER,
//                 `Hi Syd, could you let me know when "${product.name}" is back in stock?`
//               )}
//               className="inline-block mt-3 font-mono text-xs uppercase tracking-wide font-bold border border-wine px-3 py-2"
//             >
//               Ask Syd about restock →
//             </a>
//           </div>
//         ) : (
//           <>
//             <div className="px-5 md:px-0 pt-6">
//               <span className="eyebrow block mb-2 text-soft normal-case tracking-normal">Quantity</span>
//               <QuantityStepper quantity={quantity} onChange={setQuantity} max={product.stock_quantity} />
//             </div>

//             <div className="px-5 md:px-0 pt-6">
//               <span className="eyebrow block mb-2 text-soft normal-case tracking-normal">
//                 Pickup or delivery
//               </span>
//               <FulfillmentPicker
//                 fulfillment={fulfillment}
//                 onChange={setFulfillment}
//                 address={address}
//                 onAddressChange={setAddress}
//                 area={area}
//                 onAreaChange={setArea}
//                 note={deliveryNote}
//                 onNoteChange={setDeliveryNote}
//               />
//             </div>



//             <div className="px-5 md:px-0 pt-6 flex flex-col gap-2.5 max-w-sm">
//               <span className="eyebrow block text-soft normal-case tracking-normal">Your details</span>
//               <input
//                 type="text"
//                 placeholder="Your name"
//                 value={customerName}
//                 onChange={(e) => setCustomerName(e.target.value)}
//                 className="border border-line bg-card px-3 py-2.5 text-sm"
//               />
//               <input
//                 type="tel"
//                 placeholder="WhatsApp number"
//                 value={customerPhone}
//                 onChange={(e) => setCustomerPhone(e.target.value)}
//                 className="border border-line bg-card px-3 py-2.5 text-sm"
//               />
//             </div>
//             {/* BRAIDING SERVICE NOTICE */}
//             <div className="mx-5 md:mx-0 mt-6 p-[18px] bg-ink text-canvas relative overflow-hidden">
//               <div className="eyebrow text-gold">
//                 Want Syd to install it?
//               </div>

//               <h3 className="font-display text-[19px] text-white mt-1.5">
//                 Syd can braid it for you too.
//               </h3>

//               <p className="text-[12.5px] text-canvas/70 mt-1.5 leading-5">
//                 This purchase is for the hair extension only. If you would
//                 like Syd to create and install your look, explore her braiding
//                 services and book a separate appointment.
//               </p>

//               <a
//                 href="/services"
//                 className="inline-block mt-4 text-gold text-xs font-semibold uppercase tracking-wide border-b border-gold pb-1"
//               >
//                 Explore braiding services →
//               </a>
//             </div>

//             {error && <p className="px-5 md:px-0 pt-4 text-sm text-wine">{error}</p>}

//             <div className="sticky bottom-[74px] md:bottom-6 z-20 mx-5 md:mx-0 mt-6 p-3.5 flex items-center justify-between gap-2.5 bg-wine text-white shadow-[0_12px_28px_-14px_rgba(28,20,16,0.35)]">
//               <div className="font-mono">
//                 <span className="block text-[9.5px] opacity-70 uppercase tracking-wide">Subtotal</span>
//                 <b className="text-[15px]">{formatNaira(subtotal)}</b>
//               </div>
//               <button
//                 type="button"
//                 onClick={handleSubmit}
//                 disabled={isPending}
//                 className="flex items-center gap-2 bg-white text-wineDeep px-4 py-2.5 font-bold text-[12.5px] disabled:opacity-60"
//               >
//                 {isPending ? "Saving order…" : "Continue on WhatsApp"}
//               </button>
//             </div>

//             <p className="text-center md:text-left text-[10.5px] text-soft px-5 md:px-0 pt-4 pb-2">
//               Order is saved before WhatsApp opens, so Syd sees it even before you send.
//             </p>
//           </>
//         )}
//       </div>
//     </div>
//   );
// }
"use client";

import {
  useEffect,
  useState,
  useTransition,
} from "react";

import {
  formatNaira,
  stockLabel,
} from "@/lib/format";

import {
  buildOrderMessage,
  buildWaLink,
} from "@/lib/whatsapp";

import { createOrder } from "@/app/actions/orders";

import ProductGallery from "./ProductGallery";
import QuantityStepper from "./QuantityStepper";
import FulfillmentPicker from "./FulfillmentPicker";
import RelatedStyles from "./RelatedStyles";

import type {
  FulfillmentType,
  ProductWithMedia,
  RelatedStyle,
} from "@/types/database";

const BUSINESS_ID =
  process.env.NEXT_PUBLIC_BUSINESS_ID!;

const WHATSAPP_NUMBER =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER!;

export default function ProductDetailClient({
  product,
  relatedStyles,
}: {
  product: ProductWithMedia;
  relatedStyles: RelatedStyle[];
}) {
  /* =====================================================
     REAL STOCK
  ===================================================== */

  const availableStock = Math.max(
    Number(product.stock_quantity ?? 0),
    0
  );

  const lowStockThreshold = Number(
    product.low_stock_threshold ?? 0
  );

  const derivedStockStatus =
    availableStock <= 0
      ? "out_of_stock"
      : lowStockThreshold > 0 &&
          availableStock <= lowStockThreshold
        ? "low_stock"
        : "in_stock";

  const isOutOfStock =
    availableStock === 0;

  /* =====================================================
     STATE
  ===================================================== */

  const [quantity, setQuantity] =
    useState(
      availableStock > 0 ? 1 : 0
    );

  const [
    fulfillment,
    setFulfillment,
  ] =
    useState<FulfillmentType>(
      "pickup"
    );

  const [address, setAddress] =
    useState("");

  const [area, setArea] =
    useState("");

  const [
    deliveryNote,
    setDeliveryNote,
  ] = useState("");

  const [
    customerName,
    setCustomerName,
  ] = useState("");

  const [
    customerPhone,
    setCustomerPhone,
  ] = useState("");

  const [
    isPending,
    startTransition,
  ] = useTransition();

  const [error, setError] =
    useState<string | null>(null);

  /* =====================================================
     KEEP QUANTITY INSIDE STOCK LIMIT
  ===================================================== */

  useEffect(() => {
    if (availableStock <= 0) {
      setQuantity(0);
      return;
    }

    setQuantity((current) => {
      if (current < 1) {
        return 1;
      }

      if (
        current >
        availableStock
      ) {
        return availableStock;
      }

      return current;
    });
  }, [availableStock]);

  function handleQuantityChange(
    nextQuantity: number
  ) {
    if (availableStock <= 0) {
      setQuantity(0);
      return;
    }

    const safeQuantity =
      Math.min(
        Math.max(
          Number(nextQuantity) || 1,
          1
        ),
        availableStock
      );

    setQuantity(safeQuantity);
  }

  /* =====================================================
     CALCULATIONS
  ===================================================== */

  const subtotal =
    Number(product.price ?? 0) *
    quantity;

  const stockClass =
    derivedStockStatus ===
    "out_of_stock"
      ? "text-wine border-wine"
      : derivedStockStatus ===
          "low_stock"
        ? "text-copper border-copper"
        : "text-[#3E6B4A] border-[#3E6B4A]";

  /* =====================================================
     ORDER
  ===================================================== */

  function handleSubmit() {
    setError(null);

    if (isOutOfStock) {
      setError(
        "This product is currently out of stock."
      );
      return;
    }

    if (
      quantity < 1 ||
      quantity > availableStock
    ) {
      setError(
        `Only ${availableStock} ${
          availableStock === 1
            ? "item is"
            : "items are"
        } currently available.`
      );
      return;
    }

    if (
      !customerName.trim() ||
      !customerPhone.trim()
    ) {
      setError(
        "Please add your name and WhatsApp number first."
      );
      return;
    }

    if (
      fulfillment ===
        "delivery" &&
      !address.trim()
    ) {
      setError(
        "Please add a delivery address, or switch to pickup."
      );
      return;
    }

    startTransition(
      async () => {
        const result =
          await createOrder({
            business_id:
              BUSINESS_ID,

            customer_name:
              customerName.trim(),

            whatsapp_number:
              customerPhone.trim(),

            fulfillment_type:
              fulfillment,

            delivery_address:
              fulfillment ===
              "delivery"
                ? address.trim()
                : undefined,

            delivery_area:
              fulfillment ===
              "delivery"
                ? area.trim()
                : undefined,

            delivery_note:
              fulfillment ===
              "delivery"
                ? deliveryNote.trim()
                : undefined,

            total_amount:
              subtotal,

            wants_braiding:
              false,

            requested_service_id:
              null,

            preferred_appointment_date:
              null,

            items: [
              {
                product_id:
                  product.id,

                product_name_snapshot:
                  product.name,

                unit_price:
                  Number(
                    product.price ??
                      0
                  ),

                quantity,

                line_total:
                  subtotal,
              },
            ],
          });

        if (!result.success) {
          setError(
            result.error
          );
          return;
        }

        const message =
          buildOrderMessage({
            customerName:
              customerName.trim(),

            productName:
              product.name,

            colour:
              product.colour,

            quantity,

            unitPrice:
              Number(
                product.price ??
                  0
              ),

            subtotal,

            fulfillment,

            deliveryAddress:
              address,
          });

        window.location.href =
          buildWaLink(
            WHATSAPP_NUMBER,
            message
          );
      }
    );
  }

  return (
    <div className="mx-auto max-w-7xl md:grid md:grid-cols-2 md:items-start md:gap-12 md:px-8 md:pt-8 lg:gap-16 lg:px-10">

      {/* =================================================
          PRODUCT GALLERY
      ================================================= */}

      <div className="md:sticky md:top-24">
        <ProductGallery
          media={
            product.product_media
          }
          productName={
            product.name
          }
        />
      </div>

      {/* =================================================
          PRODUCT DETAILS
      ================================================= */}

      <div>
        <div className="px-5 pt-1.5 md:px-0 md:pt-0">
          <div className="eyebrow">
            {product.category ??
              "Curly Extension"}
          </div>

          <h1 className="mt-1 font-display text-[26px] font-semibold md:text-3xl">
            {product.name}
          </h1>

          <div className="mt-2.5 flex items-center justify-between gap-3">
            <span className="font-mono text-xl font-bold">
              {formatNaira(
                Number(
                  product.price ??
                    0
                )
              )}
            </span>

            <span
              className={`
                border
                px-2.5
                py-1
                font-mono
                text-[10.5px]
                font-bold
                uppercase
                tracking-wide
                ${stockClass}
              `}
            >
              {stockLabel(
                derivedStockStatus
              )}
            </span>
          </div>

          {/* COLOUR */}

          <div className="mt-2.5 flex items-center gap-1.5">
            <span
              className="h-3 w-3 rounded-full border border-ink/25"
              style={{
                background:
                  product.colour_hex ??
                  "#999",
              }}
            />

            <span className="text-[12.5px] text-soft">
              {product.colour}
            </span>
          </div>

          {/* REAL STOCK */}

          {!isOutOfStock && (
            <p
              className={`
                mt-2
                font-mono
                text-[9.5px]
                font-bold
                uppercase
                tracking-wide
                ${
                  derivedStockStatus ===
                  "low_stock"
                    ? "text-copper"
                    : "text-soft"
                }
              `}
            >
              {availableStock}{" "}
              {availableStock === 1
                ? "item"
                : "items"}{" "}
              available
            </p>
          )}
        </div>

        {/* =================================================
            OUT OF STOCK
        ================================================= */}

        {isOutOfStock ? (
          <div className="mx-5 mt-6 border border-wine p-4 md:mx-0">
            <p className="text-sm font-semibold text-wine">
              This colour is
              currently out of
              stock.
            </p>

            <a
              href={buildWaLink(
                WHATSAPP_NUMBER,
                `Hi Syd, could you let me know when "${product.name}" is back in stock?`
              )}
              className="mt-3 inline-block border border-wine px-3 py-2 font-mono text-xs font-bold uppercase tracking-wide"
            >
              Ask Syd about
              restock →
            </a>
          </div>
        ) : (
          <>
            {/* =============================================
                QUANTITY
            ============================================= */}

            <div className="px-5 pt-6 md:px-0">
              <span className="eyebrow mb-2 block normal-case tracking-normal text-soft">
                Quantity
              </span>

              <QuantityStepper
                quantity={
                  quantity
                }
                onChange={
                  handleQuantityChange
                }
                max={
                  availableStock
                }
              />

              <p className="mt-2 text-[10px] text-soft">
                Maximum available:{" "}
                {availableStock}
              </p>
            </div>

            {/* =============================================
                FULFILLMENT
            ============================================= */}

            <div className="px-5 pt-6 md:px-0">
              <span className="eyebrow mb-2 block normal-case tracking-normal text-soft">
                Pickup or
                delivery
              </span>

              <FulfillmentPicker
                fulfillment={
                  fulfillment
                }
                onChange={
                  setFulfillment
                }
                address={
                  address
                }
                onAddressChange={
                  setAddress
                }
                area={area}
                onAreaChange={
                  setArea
                }
                note={
                  deliveryNote
                }
                onNoteChange={
                  setDeliveryNote
                }
              />
            </div>

            {/* =============================================
                CUSTOMER DETAILS
            ============================================= */}

            <div className="flex max-w-sm flex-col gap-2.5 px-5 pt-6 md:px-0">
              <span className="eyebrow block normal-case tracking-normal text-soft">
                Your details
              </span>

              <input
                type="text"
                placeholder="Your name"
                value={
                  customerName
                }
                onChange={(e) =>
                  setCustomerName(
                    e.target.value
                  )
                }
                className="border border-line bg-card px-3 py-2.5 text-sm"
              />

              <input
                type="tel"
                placeholder="WhatsApp number"
                value={
                  customerPhone
                }
                onChange={(e) =>
                  setCustomerPhone(
                    e.target.value
                  )
                }
                className="border border-line bg-card px-3 py-2.5 text-sm"
              />
            </div>

            {/* =============================================
                BRAIDING NOTICE
            ============================================= */}

            <div className="relative mx-5 mt-6 overflow-hidden bg-ink p-[18px] text-canvas md:mx-0">
              <div className="eyebrow text-gold">
                Want Syd to
                install it?
              </div>

              <h3 className="mt-1.5 font-display text-[19px] text-white">
                Syd can braid it
                for you too.
              </h3>

              <p className="mt-1.5 text-[12.5px] leading-5 text-canvas/70">
                This purchase is
                for the hair
                extension only. If
                you would like Syd
                to create and
                install your look,
                explore her
                braiding services
                and book a separate
                appointment.
              </p>

              <a
                href="/services"
                className="mt-4 inline-block border-b border-gold pb-1 text-xs font-semibold uppercase tracking-wide text-gold"
              >
                Explore braiding
                services →
              </a>
            </div>

            {/* ERROR */}

            {error && (
              <p className="px-5 pt-4 text-sm text-wine md:px-0">
                {error}
              </p>
            )}

            {/* =============================================
                ORDER BAR
            ============================================= */}

            <div className="sticky bottom-[74px] z-20 mx-5 mt-6 flex items-center justify-between gap-2.5 bg-wine p-3.5 text-white shadow-[0_12px_28px_-14px_rgba(28,20,16,0.35)] md:bottom-6 md:mx-0">
              <div className="font-mono">
                <span className="block text-[9.5px] uppercase tracking-wide opacity-70">
                  Subtotal
                </span>

                <b className="text-[15px]">
                  {formatNaira(
                    subtotal
                  )}
                </b>
              </div>

              <button
                type="button"
                onClick={
                  handleSubmit
                }
                disabled={
                  isPending ||
                  isOutOfStock ||
                  quantity < 1 ||
                  quantity >
                    availableStock
                }
                className="flex items-center gap-2 bg-white px-4 py-2.5 text-[12.5px] font-bold text-wineDeep disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isPending
                  ? "Saving order…"
                  : "Continue on WhatsApp"}
              </button>
            </div>

            <p className="px-5 pb-2 pt-4 text-center text-[10.5px] text-soft md:px-0 md:text-left">
              Order is saved
              before WhatsApp
              opens, so Syd sees it
              even before you send.
            </p>
          </>
        )}
      </div>
    </div>
  );
}