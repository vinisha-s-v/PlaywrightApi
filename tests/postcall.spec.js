import test, { expect } from "@playwright/test";

test.only("Post Call Example with Token ", async function ({ request }) {

  const authdata = {
    "username": "admin",
    "password": "password123"
  }
  const response = await request.post("https://restful-booker.herokuapp.com/auth", { headers: { "Content-Type": "application/json" }, data: authdata })
  console.log(response.status())
  const responseData = await response.json()
  console.log(responseData)
  expect(responseData.token).not.toBeNull();
})

test("Post Call Example with Booking ID ", async function ({ request }) {

  const bookingdata = {
                       "firstname": "Jim",
                       "lastname": "Brown",
                       "totalprice": 111,
                       "depositpaid": true,
                       "bookingdates": {
                               "checkin": "2018-01-01",
                              "checkout": "2019-01-01"
                                      },
                     "additionalneeds": "Breakfast"
  }
  const response = await request.post("https://restful-booker.herokuapp.com/booking", { headers: { "Content-Type": "application/json" }, data: bookingdata })
  console.log(response.status())
  const responseData = await response.json()
  console.log(responseData)
  expect(responseData.token).not.toBeNull();
  console.log("Booking ID is: "+responseData.bookingid);
  expect(responseData.bookingid).not.toBeNull();
  expect(responseData.booking.firstname).toBe(bookingdata.firstname);
})