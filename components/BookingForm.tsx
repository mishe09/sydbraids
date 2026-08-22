// "use client";

// import {
//   useMemo,
//   useState,
//   useTransition,
// } from "react";

// import {
//   createBooking,
// } from "@/app/actions/bookings";

// import {
//   buildWaLink,
// } from "@/lib/whatsapp";

// const WHATSAPP_NUMBER =
//   process.env
//     .NEXT_PUBLIC_WHATSAPP_NUMBER!;

// type Service = {
//   id: string;
//   name: string;

//   description:
//     | string
//     | null;

//   available_lengths:
//     | string[]
//     | null;

//   home_service_available:
//     | boolean
//     | null;
// };

// export default function BookingForm({
//   businessId,
//   services,
// }: {
//   businessId: string;
//   services: Service[];
// }) {
//   const [
//     serviceId,
//     setServiceId,
//   ] = useState("");

//   const [
//     fullName,
//     setFullName,
//   ] = useState("");

//   const [
//     whatsappNumber,
//     setWhatsappNumber,
//   ] = useState("");

//   const [
//     preferredDate,
//     setPreferredDate,
//   ] = useState("");

//   const [
//     preferredTime,
//     setPreferredTime,
//   ] = useState("");

//   const [
//     preferredLength,
//     setPreferredLength,
//   ] = useState("");

//   const [
//     preferredColour,
//     setPreferredColour,
//   ] = useState("");

//   const [
//     wantsHomeService,
//     setWantsHomeService,
//   ] = useState(false);

//   const [
//     address,
//     setAddress,
//   ] = useState("");

//   const [
//     productOption,
//     setProductOption,
//   ] = useState("");

//   const [
//     notes,
//     setNotes,
//   ] = useState("");

//   const [
//     error,
//     setError,
//   ] =
//     useState<string | null>(
//       null
//     );

//   const [
//     isPending,
//     startTransition,
//   ] = useTransition();

//   const selectedService =
//     useMemo(
//       () =>
//         services.find(
//           (service) =>
//             service.id ===
//             serviceId
//         ) ?? null,
//       [
//         services,
//         serviceId,
//       ]
//     );

//   const availableLengths =
//     selectedService
//       ?.available_lengths ??
//     [];

//   const today =
//     new Date()
//       .toISOString()
//       .split("T")[0];

//   function handleSubmit(
//     event: React.FormEvent<HTMLFormElement>
//   ) {
//     event.preventDefault();

//     setError(null);

//     if (!serviceId) {
//       setError(
//         "Please choose a braiding service."
//       );

//       return;
//     }

//     if (!fullName.trim()) {
//       setError(
//         "Please enter your name."
//       );

//       return;
//     }

//     if (
//       !whatsappNumber.trim()
//     ) {
//       setError(
//         "Please enter your WhatsApp number."
//       );

//       return;
//     }

//     if (!preferredDate) {
//       setError(
//         "Please choose your preferred date."
//       );

//       return;
//     }

//     if (
//       wantsHomeService &&
//       !address.trim()
//     ) {
//       setError(
//         "Please enter the address for the home service."
//       );

//       return;
//     }

//     startTransition(
//       async () => {
//         const result =
//           await createBooking({
//             business_id:
//               businessId,

//             service_id:
//               serviceId,

//             full_name:
//               fullName,

//             whatsapp_number:
//               whatsappNumber,

//             preferred_date:
//               preferredDate,

//             preferred_time:
//               preferredTime,

//             preferred_length:
//               preferredLength,

//             preferred_colour:
//               preferredColour,

//             address:
//               wantsHomeService
//                 ? address
//                 : undefined,

//             product_option:
//               productOption,

//             notes,
//           });

//         if (!result.success) {
//           setError(
//             result.error
//           );

//           return;
//         }

//         const serviceName =
//           selectedService
//             ?.name ??
//           "braiding service";

//         const message = [
//           `Hi Syd, I just submitted a booking request.`,
//           ``,
//           `Name: ${fullName}`,
//           `Service: ${serviceName}`,
//           `Preferred date: ${preferredDate}`,
//           preferredTime
//             ? `Preferred time: ${preferredTime}`
//             : null,
//           preferredLength
//             ? `Length: ${preferredLength}`
//             : null,
//           preferredColour
//             ? `Colour: ${preferredColour}`
//             : null,
//           wantsHomeService
//             ? `Home service: Yes`
//             : `Home service: No`,
//           wantsHomeService &&
//           address
//             ? `Address: ${address}`
//             : null,
//           productOption
//             ? `Hair/product: ${productOption}`
//             : null,
//           notes
//             ? `Notes: ${notes}`
//             : null,
//           ``,
//           `Booking reference: ${result.bookingId}`,
//           ``,
//           `I understand the date/time is a request and will be confirmed with you.`,
//         ]
//           .filter(Boolean)
//           .join("\n");

//         window.location.href =
//           buildWaLink(
//             WHATSAPP_NUMBER,
//             message
//           );
//       }
//     );
//   }

//   return (
//     <main className="min-h-screen bg-canvas pb-24">
//       {/* HERO */}

//       <section className="border-b border-line px-5 py-10 md:px-8 md:py-14">
//         <div className="mx-auto max-w-4xl">
//           <p className="eyebrow text-wine">
//             Syd Braids
//           </p>

//           <h1 className="mt-2 max-w-2xl font-display text-3xl font-semibold leading-tight text-ink md:text-5xl">
//             Request your
//             appointment.
//           </h1>

//           <p className="mt-4 max-w-xl text-[13px] leading-6 text-soft md:text-sm">
//             Choose your preferred
//             style and date. Syd
//             will confirm the final
//             appointment details
//             with you on WhatsApp.
//           </p>
//         </div>
//       </section>

//       <form
//         onSubmit={
//           handleSubmit
//         }
//         className="mx-auto max-w-4xl space-y-6 px-5 py-8 md:px-8"
//       >
//         {/* SERVICE */}

//         <FormSection
//           number="01"
//           title="Choose your style"
//         >
//           <Field label="Braiding service">
//             <select
//               required
//               value={
//                 serviceId
//               }
//               onChange={(e) => {
//                 setServiceId(
//                   e.target.value
//                 );

//                 setPreferredLength(
//                   ""
//                 );

//                 setWantsHomeService(
//                   false
//                 );
//               }}
//               className={
//                 inputClass
//               }
//             >
//               <option value="">
//                 Select a service
//               </option>

//               {services.map(
//                 (service) => (
//                   <option
//                     key={
//                       service.id
//                     }
//                     value={
//                       service.id
//                     }
//                   >
//                     {
//                       service.name
//                     }
//                   </option>
//                 )
//               )}
//             </select>
//           </Field>

//           {selectedService
//             ?.description && (
//             <div className="rounded-xl bg-canvasDeep p-4">
//               <p className="text-[12px] leading-5 text-soft">
//                 {
//                   selectedService.description
//                 }
//               </p>
//             </div>
//           )}

//           {availableLengths.length >
//             0 && (
//             <Field label="Preferred length">
//               <select
//                 value={
//                   preferredLength
//                 }
//                 onChange={(e) =>
//                   setPreferredLength(
//                     e.target
//                       .value
//                   )
//                 }
//                 className={
//                   inputClass
//                 }
//               >
//                 <option value="">
//                   Select length
//                 </option>

//                 {availableLengths.map(
//                   (length) => (
//                     <option
//                       key={
//                         length
//                       }
//                       value={
//                         length
//                       }
//                     >
//                       {length}
//                     </option>
//                   )
//                 )}
//               </select>
//             </Field>
//           )}

//           <Field label="Preferred colour">
//             <input
//               value={
//                 preferredColour
//               }
//               onChange={(e) =>
//                 setPreferredColour(
//                   e.target.value
//                 )
//               }
//               placeholder="e.g. Black, Burgundy..."
//               className={
//                 inputClass
//               }
//             />
//           </Field>

//           <Field label="Hair / extension preference">
//             <input
//               value={
//                 productOption
//               }
//               onChange={(e) =>
//                 setProductOption(
//                   e.target.value
//                 )
//               }
//               placeholder="Bringing my own / buying from Syd / discuss with Syd"
//               className={
//                 inputClass
//               }
//             />
//           </Field>
//         </FormSection>

//         {/* DATE */}

//         <FormSection
//           number="02"
//           title="Preferred appointment"
//         >
//           <div className="grid gap-4 sm:grid-cols-2">
//             <Field label="Preferred date">
//               <input
//                 type="date"
//                 required
//                 min={today}
//                 value={
//                   preferredDate
//                 }
//                 onChange={(e) =>
//                   setPreferredDate(
//                     e.target.value
//                   )
//                 }
//                 className={
//                   inputClass
//                 }
//               />
//             </Field>

//             <Field label="Preferred time">
//               <input
//                 type="time"
//                 value={
//                   preferredTime
//                 }
//                 onChange={(e) =>
//                   setPreferredTime(
//                     e.target.value
//                   )
//                 }
//                 className={
//                   inputClass
//                 }
//               />
//             </Field>
//           </div>

//           <div className="rounded-xl border border-[#D8B07A]/30 bg-[#D8B07A]/5 p-4">
//             <p className="text-[11px] leading-5 text-[#795B36]">
//               Your date and time
//               are a preference,
//               not an automatic
//               confirmation. Syd
//               will confirm what
//               works with you
//               directly.
//             </p>
//           </div>
//         </FormSection>

//         {/* LOCATION */}

//         <FormSection
//           number="03"
//           title="Where?"
//         >
//           {selectedService
//             ?.home_service_available ? (
//             <>
//               <div className="grid grid-cols-2 gap-3">
//                 <button
//                   type="button"
//                   onClick={() =>
//                     setWantsHomeService(
//                       false
//                     )
//                   }
//                   className={`
//                     rounded-xl
//                     border
//                     p-4
//                     text-left
//                     transition

//                     ${
//                       !wantsHomeService
//                         ? "border-ink bg-ink text-white"
//                         : "border-line bg-white text-ink"
//                     }
//                   `}
//                 >
//                   <p className="text-sm font-semibold">
//                     Go to Syd
//                   </p>

//                   <p
//                     className={`mt-1 text-[10px] ${
//                       !wantsHomeService
//                         ? "text-white/60"
//                         : "text-soft"
//                     }`}
//                   >
//                     Appointment
//                     at Syd&apos;s
//                     location.
//                   </p>
//                 </button>

//                 <button
//                   type="button"
//                   onClick={() =>
//                     setWantsHomeService(
//                       true
//                     )
//                   }
//                   className={`
//                     rounded-xl
//                     border
//                     p-4
//                     text-left
//                     transition

//                     ${
//                       wantsHomeService
//                         ? "border-ink bg-ink text-white"
//                         : "border-line bg-white text-ink"
//                     }
//                   `}
//                 >
//                   <p className="text-sm font-semibold">
//                     Home service
//                   </p>

//                   <p
//                     className={`mt-1 text-[10px] ${
//                       wantsHomeService
//                         ? "text-white/60"
//                         : "text-soft"
//                     }`}
//                   >
//                     Request Syd at
//                     your location.
//                   </p>
//                 </button>
//               </div>

//               {wantsHomeService && (
//                 <Field label="Your address">
//                   <textarea
//                     rows={3}
//                     value={
//                       address
//                     }
//                     onChange={(e) =>
//                       setAddress(
//                         e.target
//                           .value
//                       )
//                     }
//                     placeholder="Enter your location/address"
//                     className={
//                       inputClass
//                     }
//                   />
//                 </Field>
//               )}
//             </>
//           ) : (
//             <div className="rounded-xl bg-canvasDeep p-4">
//               <p className="text-[12px] text-ink">
//                 This service is
//                 currently available
//                 at Syd&apos;s
//                 location.
//               </p>
//             </div>
//           )}
//         </FormSection>

//         {/* CUSTOMER */}

//         <FormSection
//           number="04"
//           title="Your details"
//         >
//           <div className="grid gap-4 sm:grid-cols-2">
//             <Field label="Your name">
//               <input
//                 required
//                 value={
//                   fullName
//                 }
//                 onChange={(e) =>
//                   setFullName(
//                     e.target.value
//                   )
//                 }
//                 placeholder="Your name"
//                 className={
//                   inputClass
//                 }
//               />
//             </Field>

//             <Field label="WhatsApp number">
//               <input
//                 type="tel"
//                 required
//                 value={
//                   whatsappNumber
//                 }
//                 onChange={(e) =>
//                   setWhatsappNumber(
//                     e.target.value
//                   )
//                 }
//                 placeholder="+234..."
//                 className={
//                   inputClass
//                 }
//               />
//             </Field>
//           </div>

//           <Field label="Anything Syd should know?">
//             <textarea
//               rows={4}
//               value={notes}
//               onChange={(e) =>
//                 setNotes(
//                   e.target.value
//                 )
//               }
//               placeholder="Hair condition, special request, questions..."
//               className={
//                 inputClass
//               }
//             />
//           </Field>
//         </FormSection>

//         {/* ERROR */}

//         {error && (
//           <div className="rounded-xl border border-wine/20 bg-wine/5 px-4 py-3 text-[12px] text-wine">
//             {error}
//           </div>
//         )}

//         {/* SUBMIT */}

//         <section className="rounded-2xl bg-ink p-5 text-white md:p-6">
//           <p className="font-display text-xl">
//             Ready to request
//             your appointment?
//           </p>

//           <p className="mt-2 max-w-xl text-[11px] leading-5 text-white/60">
//             Your request will be
//             saved for Syd before
//             WhatsApp opens.
//           </p>

//           <button
//             type="submit"
//             disabled={
//               isPending
//             }
//             className="mt-5 w-full rounded-xl bg-white px-5 py-4 font-mono text-[10px] font-bold uppercase tracking-wide text-ink transition hover:bg-canvas disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
//           >
//             {isPending
//               ? "Saving request..."
//               : "Request booking on WhatsApp →"}
//           </button>
//         </section>
//       </form>
//     </main>
//   );
// }

// /* ===============================================
//    UI
// =============================================== */

// function FormSection({
//   number,
//   title,
//   children,
// }: {
//   number: string;
//   title: string;
//   children:
//     React.ReactNode;
// }) {
//   return (
//     <section className="rounded-2xl border border-line bg-white p-5 shadow-sm md:p-6">
//       <div className="flex items-center gap-3">
//         <span className="font-mono text-[9px] font-bold text-wine">
//           {number}
//         </span>

//         <h2 className="font-display text-xl font-semibold text-ink">
//           {title}
//         </h2>
//       </div>

//       <div className="mt-5 space-y-4">
//         {children}
//       </div>
//     </section>
//   );
// }

// function Field({
//   label,
//   children,
// }: {
//   label: string;
//   children:
//     React.ReactNode;
// }) {
//   return (
//     <label className="block">
//       <span className="mb-1.5 block font-mono text-[9px] font-bold uppercase tracking-wide text-soft">
//         {label}
//       </span>

//       {children}
//     </label>
//   );
// }

// const inputClass =
//   "w-full rounded-xl border border-line bg-canvas px-3.5 py-3 text-sm text-ink outline-none transition placeholder:text-soft/60 focus:border-wine focus:bg-white";





"use client";

import {
  useMemo,
  useState,
  useTransition,
} from "react";

import {
  createBooking,
} from "@/app/actions/bookings";

import {
  buildWaLink,
} from "@/lib/whatsapp";

const WHATSAPP_NUMBER =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER!;

/* =========================================================
   TYPES
========================================================= */

type Service = {
  id: string;
  name: string;

  description:
    | string
    | null;

  available_lengths:
    | string[]
    | null;

  home_service_available:
    | boolean
    | null;
};

/* =========================================================
   BOOKING FORM
========================================================= */

export default function BookingForm({
  businessId,
  services,
}: {
  businessId: string;
  services: Service[];
}) {
  const [
    serviceId,
    setServiceId,
  ] = useState("");

  const [
    fullName,
    setFullName,
  ] = useState("");

  const [
    whatsappNumber,
    setWhatsappNumber,
  ] = useState("");

  const [
    preferredDate,
    setPreferredDate,
  ] = useState("");

  const [
    preferredTime,
    setPreferredTime,
  ] = useState("");

  const [
    preferredLength,
    setPreferredLength,
  ] = useState("");

  const [
    preferredColour,
    setPreferredColour,
  ] = useState("");

  const [
    wantsHomeService,
    setWantsHomeService,
  ] = useState(false);

  const [
    address,
    setAddress,
  ] = useState("");

  const [
    productOption,
    setProductOption,
  ] = useState("");

  const [
    notes,
    setNotes,
  ] = useState("");

  const [
    error,
    setError,
  ] = useState<string | null>(
    null
  );

  const [
    isPending,
    startTransition,
  ] = useTransition();

  /* =========================================================
     SELECTED SERVICE
  ========================================================= */

  const selectedService =
    useMemo(
      () =>
        services.find(
          (service) =>
            service.id ===
            serviceId
        ) ?? null,
      [
        services,
        serviceId,
      ]
    );

  const availableLengths =
    selectedService
      ?.available_lengths ??
    [];

  const today =
    new Date()
      .toISOString()
      .split("T")[0];

  /* =========================================================
     SUBMIT
  ========================================================= */

  function handleSubmit(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    setError(null);

    /* -----------------------------
       VALIDATION
    ----------------------------- */

    if (!serviceId) {
      setError(
        "Please choose a braiding service."
      );

      return;
    }

    if (!fullName.trim()) {
      setError(
        "Please enter your name."
      );

      return;
    }

    if (
      !whatsappNumber.trim()
    ) {
      setError(
        "Please enter your WhatsApp number."
      );

      return;
    }

    if (!preferredDate) {
      setError(
        "Please choose your preferred date."
      );

      return;
    }

    if (
      wantsHomeService &&
      selectedService
        ?.home_service_available !== true
    ) {
      setError(
        "Home service is not available for this style."
      );

      return;
    }

    if (
      wantsHomeService &&
      !address.trim()
    ) {
      setError(
        "Please enter the address for the home service."
      );

      return;
    }

    /* -----------------------------
       CREATE BOOKING
    ----------------------------- */

    startTransition(
      async () => {
        const result =
          await createBooking({
            business_id:
              businessId,

            service_id:
              serviceId,

            full_name:
              fullName,

            whatsapp_number:
              whatsappNumber,

            preferred_date:
              preferredDate,

            preferred_time:
              preferredTime,

            preferred_length:
              preferredLength,

            preferred_colour:
              preferredColour,

            /*
             * Address is only sent
             * when Home Service is selected.
             *
             * Server converts:
             *
             * address present → "home"
             * no address       → "visit"
             */
            address:
              wantsHomeService
                ? address
                : undefined,

            /*
             * Server currently preserves this
             * inside booking notes because the
             * old product_option database column
             * has a CHECK constraint.
             */
            product_option:
              productOption,

            notes,
          });

        /* -----------------------------
           ERROR
        ----------------------------- */

        if (!result.success) {
          setError(
            result.error
          );

          return;
        }

        /* -----------------------------
           WHATSAPP MESSAGE
        ----------------------------- */

        const serviceName =
          selectedService
            ?.name ??
          "braiding service";

        const locationText =
          wantsHomeService
            ? "Home service"
            : "Syd's location";

        const message = [
          `Hi Syd, I just submitted a booking request.`,
          ``,

          `Name: ${fullName}`,

          `Service: ${serviceName}`,

          `Preferred date: ${preferredDate}`,

          preferredTime
            ? `Preferred time: ${preferredTime}`
            : null,

          preferredLength
            ? `Length: ${preferredLength}`
            : null,

          preferredColour
            ? `Colour: ${preferredColour}`
            : null,

          `Appointment location: ${locationText}`,

          wantsHomeService &&
          address
            ? `Address: ${address}`
            : null,

          productOption
            ? `Hair/product: ${productOption}`
            : null,

          notes
            ? `Notes: ${notes}`
            : null,

          ``,

          `Booking reference: ${result.bookingId}`,

          ``,

          `I understand the date/time is a request and will be confirmed with you.`,
        ]
          .filter(Boolean)
          .join("\n");

        /* -----------------------------
           OPEN WHATSAPP
        ----------------------------- */

        window.location.href =
          buildWaLink(
            WHATSAPP_NUMBER,
            message
          );
      }
    );
  }

  /* =========================================================
     PAGE
  ========================================================= */

  return (
    <main className="min-h-screen bg-canvas pb-24">

      {/* =====================================================
          HERO
      ===================================================== */}

      <section className="border-b border-line px-5 py-10 md:px-8 md:py-14">
        <div className="mx-auto max-w-4xl">

          <p className="eyebrow text-wine">
            Syd Braids
          </p>

          <h1 className="mt-2 max-w-2xl font-display text-3xl font-semibold leading-tight text-ink md:text-5xl">
            Request your appointment.
          </h1>

          <p className="mt-4 max-w-xl text-[13px] leading-6 text-soft md:text-sm">
            Choose your preferred style and date.
            Syd will confirm the final appointment
            details with you on WhatsApp.
          </p>

        </div>
      </section>

      {/* =====================================================
          FORM
      ===================================================== */}

      <form
        onSubmit={
          handleSubmit
        }
        className="mx-auto max-w-4xl space-y-6 px-5 py-8 md:px-8"
      >

        {/* =================================================
            01 — SERVICE
        ================================================= */}

        <FormSection
          number="01"
          title="Choose your style"
        >
          <Field label="Braiding service">
            <select
              required
              value={
                serviceId
              }
              onChange={(e) => {
                setServiceId(
                  e.target.value
                );

                setPreferredLength(
                  ""
                );

                /*
                 * Every time the customer
                 * changes style, reset the
                 * location to Syd.
                 */
                setWantsHomeService(
                  false
                );

                setAddress("");
              }}
              className={
                inputClass
              }
            >
              <option value="">
                Select a service
              </option>

              {services.map(
                (service) => (
                  <option
                    key={
                      service.id
                    }
                    value={
                      service.id
                    }
                  >
                    {service.name}
                  </option>
                )
              )}
            </select>
          </Field>

          {/* SERVICE DESCRIPTION */}

          {selectedService
            ?.description && (
            <div className="rounded-xl bg-canvasDeep p-4">
              <p className="text-[12px] leading-5 text-soft">
                {
                  selectedService.description
                }
              </p>
            </div>
          )}

          {/* LENGTH */}

          {availableLengths.length >
            0 && (
            <Field label="Preferred length">
              <select
                value={
                  preferredLength
                }
                onChange={(e) =>
                  setPreferredLength(
                    e.target.value
                  )
                }
                className={
                  inputClass
                }
              >
                <option value="">
                  Select length
                </option>

                {availableLengths.map(
                  (length) => (
                    <option
                      key={
                        length
                      }
                      value={
                        length
                      }
                    >
                      {length}
                    </option>
                  )
                )}
              </select>
            </Field>
          )}

          {/* COLOUR */}

          <Field label="Preferred colour">
            <input
              value={
                preferredColour
              }
              onChange={(e) =>
                setPreferredColour(
                  e.target.value
                )
              }
              placeholder="e.g. Black, Burgundy..."
              className={
                inputClass
              }
            />
          </Field>

          {/* HAIR */}

          <Field label="Hair / extension preference">
            <input
              value={
                productOption
              }
              onChange={(e) =>
                setProductOption(
                  e.target.value
                )
              }
              placeholder="Bringing my own / buying from Syd / discuss with Syd"
              className={
                inputClass
              }
            />
          </Field>

        </FormSection>

        {/* =================================================
            02 — DATE
        ================================================= */}

        <FormSection
          number="02"
          title="Preferred appointment"
        >
          <div className="grid gap-4 sm:grid-cols-2">

            <Field label="Preferred date">
              <input
                type="date"
                required
                min={today}
                value={
                  preferredDate
                }
                onChange={(e) =>
                  setPreferredDate(
                    e.target.value
                  )
                }
                className={
                  inputClass
                }
              />
            </Field>

            <Field label="Preferred time">
              <input
                type="time"
                value={
                  preferredTime
                }
                onChange={(e) =>
                  setPreferredTime(
                    e.target.value
                  )
                }
                className={
                  inputClass
                }
              />
            </Field>

          </div>

          <div className="rounded-xl border border-[#D8B07A]/30 bg-[#D8B07A]/5 p-4">
            <p className="text-[11px] leading-5 text-[#795B36]">
              Your date and time are a preference,
              not an automatic confirmation. Syd
              will confirm what works with you
              directly.
            </p>
          </div>

        </FormSection>

        {/* =================================================
            03 — LOCATION
        ================================================= */}

        <FormSection
          number="03"
          title="Where?"
        >
          {!selectedService && (
            <div className="rounded-xl bg-canvasDeep p-4">
              <p className="text-[11px] leading-5 text-soft">
                Choose a braiding service above to see
                the available appointment locations.
              </p>
            </div>
          )}

          {selectedService && (
            <>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">

                {/* -------------------------------
                    GO TO SYD
                ------------------------------- */}

                <button
                  type="button"
                  onClick={() => {
                    setWantsHomeService(
                      false
                    );

                    setAddress("");
                  }}
                  className={`
                    rounded-xl
                    border
                    p-4
                    text-left
                    transition

                    ${
                      !wantsHomeService
                        ? "border-ink bg-ink text-white"
                        : "border-line bg-white text-ink hover:border-ink/40"
                    }
                  `}
                >
                  <div className="flex items-start justify-between gap-3">

                    <div>
                      <p className="text-sm font-semibold">
                        Go to Syd
                      </p>

                      <p
                        className={`mt-1 text-[10px] leading-4 ${
                          !wantsHomeService
                            ? "text-white/60"
                            : "text-soft"
                        }`}
                      >
                        Have your appointment at
                        Syd&apos;s location in Makurdi.
                      </p>
                    </div>

                    {!wantsHomeService && (
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white text-[10px] text-ink">
                        ✓
                      </span>
                    )}

                  </div>
                </button>

                {/* -------------------------------
                    HOME SERVICE
                ------------------------------- */}

                <button
                  type="button"
                  disabled={
                    selectedService
                      .home_service_available !==
                    true
                  }
                  onClick={() => {
                    if (
                      selectedService
                        .home_service_available ===
                      true
                    ) {
                      setWantsHomeService(
                        true
                      );
                    }
                  }}
                  className={`
                    rounded-xl
                    border
                    p-4
                    text-left
                    transition

                    ${
                      selectedService
                        .home_service_available !==
                      true
                        ? "cursor-not-allowed border-line bg-canvasDeep text-soft opacity-55"
                        : wantsHomeService
                          ? "border-ink bg-ink text-white"
                          : "border-line bg-white text-ink hover:border-ink/40"
                    }
                  `}
                >
                  <div className="flex items-start justify-between gap-3">

                    <div>
                      <p className="text-sm font-semibold">
                        Home service
                      </p>

                      <p
                        className={`mt-1 text-[10px] leading-4 ${
                          wantsHomeService &&
                          selectedService
                            .home_service_available ===
                            true
                            ? "text-white/60"
                            : "text-soft"
                        }`}
                      >
                        {selectedService
                          .home_service_available ===
                        true
                          ? "Request Syd to come to your location."
                          : "Not available for this style."}
                      </p>
                    </div>

                    {wantsHomeService &&
                      selectedService
                        .home_service_available ===
                        true && (
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white text-[10px] text-ink">
                          ✓
                        </span>
                      )}

                  </div>
                </button>

              </div>

              {/* -------------------------------
                  HOME SERVICE ADDRESS
              ------------------------------- */}

              {wantsHomeService &&
                selectedService
                  .home_service_available ===
                  true && (
                  <Field label="Your address">
                    <textarea
                      rows={3}
                      required
                      value={
                        address
                      }
                      onChange={(e) =>
                        setAddress(
                          e.target.value
                        )
                      }
                      placeholder="Enter your address or location in Makurdi"
                      className={
                        inputClass
                      }
                    />
                  </Field>
                )}

              {/* -------------------------------
                  VISIT SYD NOTE
              ------------------------------- */}

              {!wantsHomeService && (
                <div className="rounded-xl bg-canvasDeep p-4">
                  <p className="text-[11px] leading-5 text-soft">
                    You&apos;ll visit Syd for this
                    appointment. Final location details
                    will be confirmed with you on
                    WhatsApp.
                  </p>
                </div>
              )}

            </>
          )}

        </FormSection>

        {/* =================================================
            04 — CUSTOMER
        ================================================= */}

        <FormSection
          number="04"
          title="Your details"
        >
          <div className="grid gap-4 sm:grid-cols-2">

            <Field label="Your name">
              <input
                required
                value={
                  fullName
                }
                onChange={(e) =>
                  setFullName(
                    e.target.value
                  )
                }
                placeholder="Your name"
                className={
                  inputClass
                }
              />
            </Field>

            <Field label="WhatsApp number">
              <input
                type="tel"
                required
                value={
                  whatsappNumber
                }
                onChange={(e) =>
                  setWhatsappNumber(
                    e.target.value
                  )
                }
                placeholder="+234..."
                className={
                  inputClass
                }
              />
            </Field>

          </div>

          <Field label="Anything Syd should know?">
            <textarea
              rows={4}
              value={
                notes
              }
              onChange={(e) =>
                setNotes(
                  e.target.value
                )
              }
              placeholder="Hair condition, special request, questions..."
              className={
                inputClass
              }
            />
          </Field>

        </FormSection>

        {/* =================================================
            ERROR
        ================================================= */}

        {error && (
          <div className="rounded-xl border border-wine/20 bg-wine/5 px-4 py-3 text-[12px] text-wine">
            {error}
          </div>
        )}

        {/* =================================================
            SUBMIT
        ================================================= */}

        <section className="rounded-2xl bg-ink p-5 text-white md:p-6">

          <p className="font-display text-xl">
            Ready to request your appointment?
          </p>

          <p className="mt-2 max-w-xl text-[11px] leading-5 text-white/60">
            Your request will be saved for Syd before
            WhatsApp opens.
          </p>

          <button
            type="submit"
            disabled={
              isPending
            }
            className="mt-5 w-full rounded-xl bg-white px-5 py-4 font-mono text-[10px] font-bold uppercase tracking-wide text-ink transition hover:bg-canvas disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
          >
            {isPending
              ? "Saving request..."
              : "Request booking on WhatsApp →"}
          </button>

        </section>

      </form>
    </main>
  );
}

/* =========================================================
   FORM SECTION
========================================================= */

function FormSection({
  number,
  title,
  children,
}: {
  number: string;
  title: string;
  children:
    React.ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-line bg-white p-5 shadow-sm md:p-6">

      <div className="flex items-center gap-3">

        <span className="font-mono text-[9px] font-bold text-wine">
          {number}
        </span>

        <h2 className="font-display text-xl font-semibold text-ink">
          {title}
        </h2>

      </div>

      <div className="mt-5 space-y-4">
        {children}
      </div>

    </section>
  );
}

/* =========================================================
   FIELD
========================================================= */

function Field({
  label,
  children,
}: {
  label: string;
  children:
    React.ReactNode;
}) {
  return (
    <label className="block">

      <span className="mb-1.5 block font-mono text-[9px] font-bold uppercase tracking-wide text-soft">
        {label}
      </span>

      {children}

    </label>
  );
}

/* =========================================================
   INPUT STYLE
========================================================= */

const inputClass =
  "w-full rounded-xl border border-line bg-canvas px-3.5 py-3 text-sm text-ink outline-none transition placeholder:text-soft/60 focus:border-wine focus:bg-white";