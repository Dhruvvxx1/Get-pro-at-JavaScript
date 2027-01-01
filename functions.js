function myName() {
    console.log("D")
    console.log("h")
    console.log("r")
    console.log("u")
    console.log("v")
}

myName()

// function addTwonumbers( number1 , number2) {
//     console.log(number1 + number2)
// }

function addTwonumbers( number1 , number2) {
//   let result = number1 + number2
//   return result
return number1 + number2

}
 const result = addTwonumbers(3,4)
 console.log(result)

 function  loginUserName(username) {
    return `${username}  just logged in  `
 }
 console.log(loginUserName("Dhruv"))

 //Happy new year 2027

 //**********************************functions 2  ?******************************************************** */
 
function CalculateCartPrice (val1, val2, ...num1) {
    return num1;
}
console.log(CalculateCartPrice(200 ,400,500,600))

function CalculateCartPric ( ...num1) {
    return num1;
}
console.log(CalculateCartPric(200 ,400,500,600))


const myNewArray = [200,100,300,400]

function returnsecondValue(getArray ) {
    return getArray[1] 
}
console.log(returnsecondValue(myNewArray))

const user = {
    username : "Dhruv",
    prices : 199
}

function HAndleObject(anyObject) {
    console.log(`Username is ${anyObject.username} and the price is ${anyObject.prices} `)
}
HAndleObject(user)