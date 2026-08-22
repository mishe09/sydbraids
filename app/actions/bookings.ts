// // "use server";

// // import { createClient } from "@/lib/supabase/server";

// // type CreateBookingInput = {
// //   business_id: string;
// //   service_id?: string | null;

// //   full_name: string;
// //   whatsapp_number: string;

// //   preferred_date: string;
// //   preferred_time?: string;

// //   preferred_length?: string;
// //   preferred_colour?: string;

// //   address?: string;
// //   product_option?: string;

// //   notes?: string;
// // };

// // export async function createBooking(
// //   input: CreateBookingInput
// // ) {
// //   const supabase = createClient();

// //   /* =============================================
// //      BASIC VALIDATION
// //   ============================================= */

// //   if (!input.business_id) {
// //     return {
// //       success: false as const,
// //       error: "Business could not be determined.",
// //     };
// //   }

// //   if (!input.full_name.trim()) {
// //     return {
// //       success: false as const,
// //       error: "Please enter your name.",
// //     };
// //   }

// //   if (!input.whatsapp_number.trim()) {
// //     return {
// //       success: false as const,
// //       error: "Please enter your WhatsApp number.",
// //     };
// //   }

// //   if (!input.preferred_date) {
// //     return {
// //       success: false as const,
// //       error: "Please choose a preferred date.",
// //     };
// //   }

// //   /* =============================================
// //      VERIFY SERVICE
// //   ============================================= */

// //   let serviceName:
// //     | string
// //     | null = null;

// //   let verifiedServiceId:
// //     | string
// //     | null = null;

// //   if (input.service_id) {
// //     const {
// //       data: service,
// //       error: serviceError,
// //     } = await supabase
// //       .from("services")
// //       .select(`
// //         id,
// //         name,
// //         is_active
// //       `)
// //       .eq(
// //         "id",
// //         input.service_id
// //       )
// //       .eq(
// //         "business_id",
// //         input.business_id
// //       )
// //       .maybeSingle();

// //     if (serviceError) {
// //       console.error(
// //         "createBooking service lookup:",
// //         serviceError
// //       );

// //       return {
// //         success: false as const,
// //         error:
// //           "Could not verify the selected service.",
// //       };
// //     }

// //     if (!service) {
// //       return {
// //         success: false as const,
// //         error:
// //           "The selected service could not be found.",
// //       };
// //     }

// //     if (
// //       service.is_active === false
// //     ) {
// //       return {
// //         success: false as const,
// //         error:
// //           "This service is currently unavailable.",
// //       };
// //     }

// //     serviceName =
// //       service.name;

// //     verifiedServiceId =
// //       service.id;
// //   }

// //   /* =============================================
// //      CREATE BOOKING
// //   ============================================= */

// //   const bookingId =
// //     crypto.randomUUID();

// //   const {
// //     error: bookingError,
// //   } = await supabase
// //     .from("bookings")
// //     .insert({
// //       id: bookingId,

// //       business_id:
// //         input.business_id,

// //       service_id:
// //         verifiedServiceId,

// //       service_type:
// //         serviceName,

// //       full_name:
// //         input.full_name.trim(),

// //       whatsapp_number:
// //         input.whatsapp_number.trim(),

// //       preferred_date:
// //         input.preferred_date,

// //       preferred_time:
// //         input.preferred_time?.trim() ||
// //         null,

// //       preferred_length:
// //         input.preferred_length?.trim() ||
// //         null,

// //       preferred_colour:
// //         input.preferred_colour?.trim() ||
// //         null,

// //       address:
// //         input.address?.trim() ||
// //         null,

// //       product_option:
// //         input.product_option?.trim() ||
// //         null,

// //       notes:
// //         input.notes?.trim() ||
// //         null,

// //       status: "requested",

// //       deposit_required:
// //         false,

// //       deposit_status:
// //         "pending",
// //     });

// //   if (bookingError) {
// //     console.error(
// //       "createBooking:",
// //       bookingError
// //     );

// //     return {
// //       success: false as const,
// //       error:
// //         bookingError.message ||
// //         "Could not save your booking request.",
// //     };
// //   }

// //   return {
// //     success: true as const,
// //     bookingId,
// //     serviceName,
// //   };
// // }



// "use server";

// import { createClient } from "@/lib/supabase/server";

// type CreateBookingInput = {
//   business_id: string;
//   service_id?: string | null;

//   full_name: string;
//   whatsapp_number: string;

//   preferred_date: string;
//   preferred_time?: string;

//   preferred_length?: string;
//   preferred_colour?: string;

//   address?: string;
//   product_option?: string;

//   notes?: string;
// };

// export async function createBooking(
//   input: CreateBookingInput
// ) {
//   const supabase = createClient();

//   /* =============================================
//      BASIC VALIDATION
//   ============================================= */

//   if (!input.business_id) {
//     return {
//       success: false as const,
//       error: "Business could not be determined.",
//     };
//   }

//   if (!input.full_name.trim()) {
//     return {
//       success: false as const,
//       error: "Please enter your name.",
//     };
//   }

//   if (!input.whatsapp_number.trim()) {
//     return {
//       success: false as const,
//       error: "Please enter your WhatsApp number.",
//     };
//   }

//   if (!input.preferred_date) {
//     return {
//       success: false as const,
//       error: "Please choose a preferred date.",
//     };
//   }

//   /* =============================================
//      VERIFY SERVICE
//   ============================================= */

//   let serviceName: string | null = null;
//   let verifiedServiceId: string | null = null;

//   if (input.service_id) {
//     const {
//       data: service,
//       error: serviceError,
//     } = await supabase
//       .from("services")
//       .select(`
//         id,
//         name,
//         is_active
//       `)
//       .eq(
//         "id",
//         input.service_id
//       )
//       .eq(
//         "business_id",
//         input.business_id
//       )
//       .maybeSingle();

//     if (serviceError) {
//       console.error(
//         "createBooking service lookup:",
//         serviceError
//       );

//       return {
//         success: false as const,
//         error:
//           "Could not verify the selected service.",
//       };
//     }

//     if (!service) {
//       return {
//         success: false as const,
//         error:
//           "The selected service could not be found.",
//       };
//     }

//     if (service.is_active === false) {
//       return {
//         success: false as const,
//         error:
//           "This service is currently unavailable.",
//       };
//     }

//     serviceName = service.name;
//     verifiedServiceId = service.id;
//   }

//   /* =============================================
//      BUILD BOOKING NOTES
//   ============================================= */

//   const bookingNotes = [
//     input.product_option?.trim()
//       ? `Hair / extension preference: ${input.product_option.trim()}`
//       : null,

//     input.notes?.trim()
//       ? input.notes.trim()
//       : null,
//   ]
//     .filter(Boolean)
//     .join("\n\n");

//   /* =============================================
//      CREATE BOOKING
//   ============================================= */

//   const bookingId =
//     crypto.randomUUID();

//   const {
//     error: bookingError,
//   } = await supabase
//     .from("bookings")
//     .insert({
//       id: bookingId,

//       business_id:
//         input.business_id,

//       service_id:
//         verifiedServiceId,

//       service_type:
//         serviceName,

//       full_name:
//         input.full_name.trim(),

//       whatsapp_number:
//         input.whatsapp_number.trim(),

//       preferred_date:
//         input.preferred_date,

//       preferred_time:
//         input.preferred_time?.trim() ||
//         null,

//       preferred_length:
//         input.preferred_length?.trim() ||
//         null,

//       preferred_colour:
//         input.preferred_colour?.trim() ||
//         null,

//       address:
//         input.address?.trim() ||
//         null,

//       /*
//        * IMPORTANT:
//        * This column has a database CHECK constraint.
//        * We are not using free text here.
//        */
//       product_option: null,

//       /*
//        * Customer hair / extension preference is
//        * preserved safely inside notes.
//        */
//       notes:
//         bookingNotes || null,

//       status:
//         "requested",

//       deposit_required:
//         false,

//       deposit_status:
//         "pending",
//     });

//   if (bookingError) {
//     console.error(
//       "createBooking:",
//       bookingError
//     );

//     return {
//       success: false as const,
//       error:
//         bookingError.message ||
//         "Could not save your booking request.",
//     };
//   }

//   /* =============================================
//      SUCCESS
//   ============================================= */

//   return {
//     success: true as const,
//     bookingId,
//     serviceName,
//   };
// }


"use server";

import { createClient } from "@/lib/supabase/server";

type CreateBookingInput = {
  business_id: string;
  service_id?: string | null;

  full_name: string;
  whatsapp_number: string;

  preferred_date: string;
  preferred_time?: string;

  preferred_length?: string;
  preferred_colour?: string;

  address?: string;
  product_option?: string;

  notes?: string;
};

export async function createBooking(
  input: CreateBookingInput
) {
  const supabase = createClient();

  /* =============================================
     BASIC VALIDATION
  ============================================= */

  if (!input.business_id) {
    return {
      success: false as const,
      error: "Business could not be determined.",
    };
  }

  if (!input.full_name.trim()) {
    return {
      success: false as const,
      error: "Please enter your name.",
    };
  }

  if (!input.whatsapp_number.trim()) {
    return {
      success: false as const,
      error: "Please enter your WhatsApp number.",
    };
  }

  if (!input.preferred_date) {
    return {
      success: false as const,
      error: "Please choose a preferred date.",
    };
  }

  /* =============================================
     VERIFY SERVICE
  ============================================= */

  let serviceName: string | null = null;
  let verifiedServiceId: string | null = null;

  if (input.service_id) {
    const {
      data: service,
      error: serviceError,
    } = await supabase
      .from("services")
      .select(`
        id,
        name,
        is_active
      `)
      .eq("id", input.service_id)
      .eq("business_id", input.business_id)
      .maybeSingle();

    if (serviceError) {
      console.error(
        "createBooking service lookup:",
        serviceError
      );

      return {
        success: false as const,
        error:
          "Could not verify the selected service.",
      };
    }

    if (!service) {
      return {
        success: false as const,
        error:
          "The selected service could not be found.",
      };
    }

    if (service.is_active === false) {
      return {
        success: false as const,
        error:
          "This service is currently unavailable.",
      };
    }

    serviceName = service.name;
    verifiedServiceId = service.id;
  }

  /* =============================================
     BUILD NOTES
  ============================================= */

  /*
   * product_option has a CHECK constraint in the
   * existing database, so the customer's free-text
   * hair preference is preserved inside notes.
   */

  const bookingNotes = [
    input.product_option?.trim()
      ? `Hair / extension preference: ${input.product_option.trim()}`
      : null,

    input.notes?.trim()
      ? input.notes.trim()
      : null,
  ]
    .filter(Boolean)
    .join("\n\n");

  /* =============================================
     DETERMINE SERVICE TYPE
  ============================================= */

  /*
   * The database allows:
   *
   * home  = Syd goes to the customer
   * visit = customer goes to Syd
   *
   * The booking form only supplies an address when
   * the customer chooses home service.
   */

  const serviceType =
    input.address?.trim()
      ? "home"
      : "visit";

  /* =============================================
     CREATE BOOKING
  ============================================= */

  const bookingId =
    crypto.randomUUID();

  const {
    error: bookingError,
  } = await supabase
    .from("bookings")
    .insert({
      id: bookingId,

      business_id:
        input.business_id,

      /*
       * Actual braid/service selected.
       * Example: Boho Braids.
       */
      service_id:
        verifiedServiceId,

      /*
       * Location type.
       * Must be "home" or "visit".
       */
      service_type:
        serviceType,

      full_name:
        input.full_name.trim(),

      whatsapp_number:
        input.whatsapp_number.trim(),

      preferred_date:
        input.preferred_date,

      preferred_time:
        input.preferred_time?.trim() ||
        null,

      preferred_length:
        input.preferred_length?.trim() ||
        null,

      preferred_colour:
        input.preferred_colour?.trim() ||
        null,

      /*
       * Address only exists for home service.
       */
      address:
        serviceType === "home"
          ? input.address?.trim() || null
          : null,

      /*
       * Do not save arbitrary free text here because
       * this column has an existing CHECK constraint.
       */
      product_option:
        null,

      /*
       * Hair preference + customer's additional notes.
       */
      notes:
        bookingNotes || null,

      status:
        "requested",

      deposit_required:
        false,

      deposit_status:
        "pending",
    });

  /* =============================================
     HANDLE DATABASE ERROR
  ============================================= */

  if (bookingError) {
    console.error(
      "createBooking:",
      bookingError
    );

    return {
      success: false as const,
      error:
        bookingError.message ||
        "Could not save your booking request.",
    };
  }

  /* =============================================
     SUCCESS
  ============================================= */

  return {
    success: true as const,
    bookingId,
    serviceName,
  };
}