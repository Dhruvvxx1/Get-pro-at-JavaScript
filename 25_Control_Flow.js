//If

const IsUserloggedIn = true 
if (2!= 3) {
    console.log("Executed")
}

//> , < , <= , >= , == , ===(checks data type also) , != ,!==

const temperature = 41 

if ( temperature< 50 ) {
    console.log("Temperature is less than 50 ")

} else {
    console.log("Temperature is greater than 50")
}
console.log("Executed")
const score  = 200 
if (score>100) {
    let power = "Fly "
    console.log( `User Power :  ${power}`) 
}

 //console.log( `User Power :  ${power}`) 

 const balance = 1000 
 if ( balance > 500 ) console.log("passed"),
 console.log("Passed2");

  if (balance < 500) {
     console.log("less than 500");
} else if (balance < 750) {
   console.log("less than 750");
    
 } else if (balance < 900) {
    console.log("less than 750");
    
 } else {
   console.log("less than 1200");

}

const userLoggedIN = true 
const userDebitcard = true
if( userDebitcard && userLoggedIN) {
     console.log("Allow to buy course ")
}
const logggedinfromGoogle = true 
const loggedinfromemail = false

if (loggedinfromemail || logggedinfromGoogle){
    console.log("User logged In ")
} 


//********************************************Switch Case ************************************************
// switch (key) {
//     case value :

//     break;

//     default:
//         break;
// }

const month = 3 

switch ( month ) {
    case 1 :
        console.log("January")
        break;
    case 2 :
        console.log("febuary ")
        break;
    case 3 :
        console.log("March ")
        break;
    case 4 :
        console.log("April ")
        break;

        default: 
        console.log("Default case is Matched")
        break;
}
const months = "march"

switch (months) {
    case "jan":
        console.log("January");
        break;
    case "feb":
        console.log("feb");
        break;
    case "march":
        console.log("march");
        break;
    case "april":
        console.log("april");
        break;

    default:
        console.log("default case match");
        break;
}