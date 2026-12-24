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

//array part 2

const MarvelHeros = ["Thor" , "Ironman" , "Superman"]
const Dc_Heroes = ["Superman" , "Flash" , "Batman"]

// MarvelHeros.push(Dc_Heroes)
// console.log(MarvelHeros);

 const allHeroes = Dc_Heroes.concat(MarvelHeros)
console.log(allHeroes);

const all_new_heroes = [...MarvelHeros, ...Dc_Heroes]  // thsi is the spread opertor it seprates every element 
console.log(all_new_heroes)

const anotherArray = [1 ,2 ,[3,4,5] ,8 ,[9,4, [3,5,[1,3]] ,[1,2]]]

const real_another_Array = anotherArray.flat(Infinity)
console.log(real_another_Array)    //flat breaks all the elements in one array

console.log(Array.isArray("Dhruv"))
console.log(Array.from("Dhruv"))
//console.log(Array.from({name: Dhruv})) // Intersting 

let score1 = 100 
let score2 = 200 
let score3 = 300
let score4 = 400
let score5 = 500
let score6 = 600
console.log(Array.of(score1,score2,score3))
console.log(Array.of (score1 , score2))
console.log (Array.of(score1, score2, score3, score4, score5,score6))
console.log(Array.of(score4, score3,score6))


