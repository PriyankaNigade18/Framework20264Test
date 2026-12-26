

import {test,expect, APIResponse} from "@playwright/test"


//let baseApiUrl="https://restful-booker.herokuapp.com";

let baseApiUrl=process.env.API_URL!;

test("Test for GET Request: get all bookingIds",async({request})=>{

let response:APIResponse=await request.get("https://restful-booker.herokuapp.com/booking");
console.log("Status code is: "+response.status());
console.log("Status message is: "+response.statusText());

//assert 
expect(response.status()).toBe(200);

//assert for text OK
expect(response.statusText()).toBe("OK");

//To get the JSON body: json()
let jsonRes=await response.json();
console.log(jsonRes);

//To get the text response
let rawResponse=await response.text();
console.log(rawResponse);

})


test("Test for GET request with BaseUrl",async({request})=>{


    let response:APIResponse=await request.get(`${baseApiUrl}/booking`);

    expect(response.status()).toBe(200);
    console.log("Status code is: "+response.status());

    //get the json body
    let jsonRes=await response.json();
    console.log(jsonRes);
    
    
})

/*
https://restful-booker.herokuapp.com/booking?firstname=Sally
BaseUrl: https://restful-booker.herokuapp.com
path parameter: /booking
paremeter which point to specific resource
query parameter: ?firstname=Sally
To filter the record we have query parameter
*/


test("Get Request with path and query parameters",async({request})=>{

//query parameter:{params:{firstname:'Sally'}}

let response:APIResponse=await request.get(`${baseApiUrl}/booking`,{params:{firstname:'Sally'}});

//let response:APIResponse=await request.get("https://restful-booker.herokuapp.com/booking?firstname=Sally");
let jsonRes=await response.json();
console.log(jsonRes);


})

test("Test for RestAPI dev app for Get request with parameters",async({request})=>{
//?id=2&id=4
let parameters=new URLSearchParams();
parameters.append("id","2");
parameters.append("id","4");

    let response:APIResponse=await request.get(`https://api.restful-api.dev/objects?${parameters.toString()}`)
    let jsonRes=await response.json();
    console.log(jsonRes);
    
})