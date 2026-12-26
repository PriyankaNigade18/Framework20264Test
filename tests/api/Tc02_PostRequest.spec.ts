

import {test,expect, APIRequest, APIResponse} from "@playwright/test"
import { log } from "reporting-labs";

let baseAPiUrl=process.env.API_URL!;

test("Test for First Post Request with Copy and paste payload",async({request})=>{

    //request payload
    let payload={
    "firstname" : "Priyanka",
    "lastname" : "Nigade",
    "totalprice" : 888,
    "depositpaid" : true,
    "bookingdates" : {
        "checkin" : "2026-12-20",
        "checkout" : "2026-12-21"
    },
    "additionalneeds" : "Breakfast"
}
console.log(typeof payload);



   let response:APIResponse= await request.post(`${baseAPiUrl}/booking`,{headers:{"Content-Type":"application/json"},data:payload});

   expect(response.status()).toBe(200);
   console.log("status code is: "+response.status());
   
   //get the Json payload
   let jsonRes=await response.json();
    console.log(jsonRes);

//validate that response contains bookingid as property
expect(jsonRes).toHaveProperty("bookingid");

//booking id is number data type
//Number:An object that represents a number of any kind.
//expect.any() matches any object instance created from the constructor or a corresponding primitive type. 
expect(jsonRes.bookingid).toEqual(expect.any(Number));

console.log("Booking id is: "+jsonRes.bookingid);

//validate firstname should be string type
expect(jsonRes.booking.firstname).toEqual(expect.any(String));
console.log("First name is: "+jsonRes.booking.firstname);


//depositpaid should be boolean
expect(jsonRes.booking.depositpaid).toEqual(expect.any(Boolean))
console.log("Depositpaid status is: "+jsonRes.booking.depositpaid);


//validate with value
//"firstname" : "Priyanka"
expect(jsonRes.booking.firstname).toBe("Priyanka");
console.log("First anme matched!");

//"checkin": "2026-12-20"
expect(jsonRes.booking.bookingdates.checkin).toBe("2026-12-20");
console.log("Checkin date is matched!");


//validate complete respons from server
//ToMatchObject(): which match with entire data/partial data with any sequence
expect(jsonRes.booking).toMatchObject({
    "firstname" : "Priyanka",
    "lastname" : "Nigade",
    "totalprice" : 888,
    "depositpaid" : true,
    "bookingdates" : {
        "checkin" : "2026-12-20",
        "checkout" : "2026-12-21"
    },
    "additionalneeds" : "Breakfast"
})
console.log("Booking object validated!");


//bookigdates object validation
//for any sequence it will work
expect(jsonRes.booking.bookingdates).toMatchObject({
    "checkout" : "2026-12-21",    
    "checkin" : "2026-12-20"
       
    })
console.log("Bookingdates object matched!");

expect(jsonRes.booking.bookingdates).toMatchObject({
       
    "checkin" : "2026-12-20"
       
    })
console.log("Bookingdates object matched!");


expect(jsonRes.booking).toMatchObject({
    "firstname" : "Priyanka",
    "lastname" : "Nigade",
    "totalprice" : 888,
    "depositpaid" : true,
    "additionalneeds" : "Breakfast"
})
console.log("Booking object validated!");

})