import { test, expect } from "@playwright/test";

test("PATCH booking - update firstname and lastname only", async ({ request }) => {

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

  // ---------- Patch data (partial update) ----------
  const patchData = {
    firstname: "AmmuPatched",
    lastname: "BrownUpdated"
  };

  // 1️⃣ Generate token
  const token = (await (await request.post(
    "https://restful-booker.herokuapp.com/auth",
    {
      headers: { "Content-Type": "application/json" },
      data: authData
    }
  )).json()).token;

  // 2️⃣ Create booking
  const bookingResponse = await request.post(
    "https://restful-booker.herokuapp.com/booking",
    {
      headers: { "Content-Type": "application/json" },
      data: createBookingData
    }
  );

  const bookingId = (await bookingResponse.json()).bookingid;

  // 3️⃣ PATCH booking (firstname & lastname only)
  await request.patch(
    `https://restful-booker.herokuapp.com/booking/${bookingId}`,
    {
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json",
        "Cookie": `token=${token}`
      },
      data: patchData
    }
  );

  // 4️⃣ GET booking and verify updated fields
  const getResponse = await request.get(
    `https://restful-booker.herokuapp.com/booking/${bookingId}`
  );

  const getBookingJson = await getResponse.json();

  // ✅ Assertions
  expect(getBookingJson.firstname).toBe("AmmuPatched");
  expect(getBookingJson.lastname).toBe("BrownUpdated");

  // ✅ Ensure other fields are NOT changed
  expect(getBookingJson.totalprice).toBe(110);
  expect(getBookingJson.depositpaid).toBe(true);
});
