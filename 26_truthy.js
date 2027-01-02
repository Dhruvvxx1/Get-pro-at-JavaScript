const UserEmail = []

if (UserEmail) {
    console.log("Got user Email")
} else {
    console.log("Dont have user Email")
}

//falsy values 
// false , 0 , -0 , bigInt 0n , "" ,null , undefined , NaN 

// Truthy values 

//"0" , 'false', "  ", [] , {}, function(){}
if ( UserEmail.length === 0 ) {
    console.log("Array is Empty ")
}

const emptyObj = {}

if (Object.keys(emptyObj).length ===0 ) {
    console.log("Object is Empty ")
}

//false == 0   true 
// false ==  '' true 
// 0 == '' true 

//Nullish coalescing Operator(??) :null Undefined 
let val1 ; 
//val1 = 5?? 10
//val1 = null ?? 20 
val1 = undefined ?? 10 ?? 20 

console.log(val1)

// Ternary operator 

// condition ? true : false 

const iceteaPrice = 100 
iceteaPrice<= 80 ? console.log("Less than 80 ") : console.log("More than 80 ")