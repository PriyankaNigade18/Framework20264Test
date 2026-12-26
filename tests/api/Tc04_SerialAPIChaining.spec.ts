
/*
Api chaining
=========
Whe we send one request and output/response of that request we use to pass input to other 
api/request then it is called api chaining

1.craete new Booking(post)--->bookingId--->same id used in getbookingdetails api
2.craete new booking(post)--->bookingId+ generate token====>send with fullupdate/partialupdate/delete

Temporary solution
================
Test suite and we can run this in sequence : serial property

*/

import {test,expect, APIResponse} from "@playwright/test"
import { readPayload } from "../../src/utility/jsonUtility.js";

let baseAPiUrl=process.env.API_URL!;


let bookingId:number;
let apiToken:string;


test.describe.serial('This is Api chaining', () => {
    

test("Post: Create new booking",async({request})=>{

    let payload=await readPayload("postData");
    let response:APIResponse=await request.post(`${baseAPiUrl}/booking`,{headers:{"Content-Type":"application/json"},data:payload});

    expect(response.status()).toBe(200);

    //get the response body
    let jsonRes=await response.json();

    //print the response
    console.log(jsonRes);
    
    //get the bookingid
    bookingId=jsonRes.bookingid;
    console.log("New booking created with booking id: "+bookingId);
    
})

test("GET request: get the booking details",async({request})=>{

    let response:APIResponse=await request.get(`${baseAPiUrl}/booking/${bookingId}`);

    expect(response.status()).toBe(200);
    console.log("Status code is: "+response.status());

    let jsonRes=await response.json();
    console.log(jsonRes);
    
    
})

test("Post Request: Create Token for update and delete",async({request})=>{

    let payload=await readPayload("authData");
    let response:APIResponse=await request.post(`${baseAPiUrl}/auth`,{headers:{
        "Content-Type": "application/json"
    },data:payload});

    expect(response.status()).toBe(200);

    //jsonResponse
    let jsonRes=await response.json();
    console.log(jsonRes);
    
    apiToken=jsonRes.token;
    console.log("Toke created : "+apiToken);
    

})


test("PUT Request: Test for Full booking update",async({request})=>{
    //read payload
    let payload=await readPayload("putData");

let response:APIResponse=await request.put(`${baseAPiUrl}/booking/${bookingId}`,{headers:{
"Content-Type":"application/json",
"Accept":"application/json",
"Cookie":`token=${apiToken}`
},data:payload});

//status code
expect(response.status()).toBe(200);
console.log("Status code is: "+response.status());

//get the json Respons
let jsonRes=await response.json();
console.log(jsonRes);

//validate "firstname" : "Jay",
expect(jsonRes.firstname).toBe("Jay");
console.log("First name matched!");

})



//assignment patch and delete

});
