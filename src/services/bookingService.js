
const DATA_URL = "/data/booking-data.json";

const wait = (milliseconds) =>
  new Promise((resolve) => setTimeout(resolve, milliseconds));

/**
 * Loads services and available booking slots.
 * Every request waits 1 second and has a 25% simulated failure chance.
 */
export async function fetchBookingData() {
  await wait(1000);

  if (Math.random() < 0.25) {
    throw new Error(
      "We couldn't load booking information. Please try again."
    );
  }

  const response = await fetch(DATA_URL);

  if (!response.ok) {
    throw new Error(
      `Unable to load booking data (HTTP ${response.status}).`
    );
  }

  const data = await response.json();

  if (
    !Array.isArray(data.services) ||
    !Array.isArray(data.slots) ||
    typeof data.visitFee !== "number"
  ) {
    throw new Error("The booking data is invalid.");
  }

  return data;
}

/**
 * Checks whether a slot is available in the supplied booking state.
 */
export function isSlotAvailable(
  slotId,
  slots,
  bookedSlotIds = []
) {
  if (!slotId || !Array.isArray(slots)) {
    return false;
  }

  const slot = slots.find((item) => item.id === slotId);

  return Boolean(
    slot &&
    slot.free &&
    !bookedSlotIds.includes(slotId)
  );
}

/**
 * Checks availability immediately before booking confirmation.
 *
 * Uses the latest locally stored bookings and the supplied
 * slot data to detect slots that have already been taken.
 */
export async function validateSlotBeforeConfirmation({
  slotId,
  slots,
  bookings = [],
}) {
  await wait(300);

  if (!slotId || !Array.isArray(slots)) {
    return {
      available: false,
      reason: "invalid_slot",
      message: "Please select a valid appointment slot.",
    };
  }

  const slot = slots.find((item) => item.id === slotId);

  if (!slot) {
    return {
      available: false,
      reason: "slot_not_found",
      message: "This appointment slot could not be found.",
    };
  }

  const bookedSlotIds = bookings
    .filter((booking) => booking.status !== "cancelled")
    .map((booking) => booking.slotId || booking.slot?.id)
    .filter(Boolean);

  const available = isSlotAvailable(
    slotId,
    slots,
    bookedSlotIds
  );

  if (!available) {
    return {
      available: false,
      reason: "slot_taken",
      message:
        "Sorry! This appointment slot is no longer available. Please select another time.",
    };
  }

  return {
    available: true,
    reason: null,
    message: "This appointment slot is still available.",
  };
}
