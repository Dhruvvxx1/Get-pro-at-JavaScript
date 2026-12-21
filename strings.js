const name = "dhruv"
const hobby = 'dancing'
console.log(`Hey, my name is ${name} and my hobby is ${hobby} `);
// to declare strings by new method

const specialname = new String('Dhruv gupta')

// in javascript the strings are the key value pairs  
// these are the strings methods 
console.log(specialname[0]);
console.log(specialname.length);
console.log(specialname.toUpperCase());
console.log(specialname.charAt(4));
console.log(specialname.indexOf('t'));

const myName = specialname.substring(0,5);
console.log(myName);
const anothername = specialname.slice(-8,4);
console.log(anothername)

const str = "     hey      "
console.log(str.trim())

// replace method

console.log(specialname.replace('gupta', 'Agarwal'))

const mypersonality = "    Overthinker     "
console.log(mypersonality.trim())

