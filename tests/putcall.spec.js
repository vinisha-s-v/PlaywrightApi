import { test, expect } from "@playwright/test";

test("PUT booking example", async ({ request }) => {

  // ---------- Auth data ----------
  const authData = {
    username: "admin",
    password: "password123"
  };

  // ---------- Create booking data ----------
  const createBookingData = {
    firstname: "Ammu",
    lastname: "Browne",
    totalprice: 110,
    depositpaid: true,
    bookingdates: {
      checkin: "2025-04-04",
      checkout: "2025-05-05"
    },
    additionalneeds: "Breakfast"
  };

  // ---------- Update booking data ----------
  const updateBookingData = {
    firstname: "Ammu Updated",
    lastname: "Browne",
    totalprice: 150,
    depositpaid: true,
    bookingdates: {
      checkin: "2025-04-04",
      checkout: "2025-05-10"
    },
    additionalneeds: "Lunch"
  };

  // 1️⃣ Generate auth token
  const authResponse = await request.post(
    "https://restful-booker.herokuapp.com/auth",
    {
      headers: { "Content-Type": "application/json" },
      data: authData
    }
  );

  const token = (await authResponse.json()).token;
  console.log("Auth token:", token);

  // 2️⃣ Create new booking
  const bookingResponse = await request.post(
    "https://restful-booker.herokuapp.com/booking",
    {
      headers: { "Content-Type": "application/json" },
      data: createBookingData
    }
  );

  const bookingJson = await bookingResponse.json();
  const bookingId = bookingJson.bookingid;
  console.log("Booking ID:", bookingId);

  // 3️⃣ Update the SAME booking
  const updateResponseData = await request.put(
    `https://restful-booker.herokuapp.com/booking/${bookingId}`,
    {
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json",
        "Cookie": `token=${token}`
      },
      data: updateBookingData
    }
  );
const upadateResponseJson = await updateResponseData.json();
  console.log("PUT Response:", upadateResponseJson);
  expect(updateResponseData.status()).toBe(200);
});
