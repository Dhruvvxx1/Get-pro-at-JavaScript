const myArray = [1,12,4,5,67]

console.log(myArray[1])

const myheros = ["Ironman" , "Hulk" , "Captain America" , "Thor"]

const myArr2 = new Array(1,2,3,4)
console.log(myArr2[2])

// my Array Method
 myArr2.push(11)
 myArr2.push(69)
 myheros.pop() // this method reomoves the last element of an array
 myheros.unshift("thor")  //it add the element in the starting 
 //myArray.shift()  //it removes the element from the strting 
 console.log(myArray)
 console.log(myheros)
 console.log(myArr2)


 console.log(myArray.includes(12))
 console.log(myArray.indexOf(12))

 const newArray = myArray.join()

 console.log(myArray)
 console.log(newArray)
 console.log(typeof newArray)

 //slice , splice

console.log("A" , myArray)

const myn1 = myArray.slice(1,3)

console.log(myn1)

console.log("B" , myArray)
const myn2 = myArray.splice(1,3)
console.log("C" , myArray)

console.log(myn2)   