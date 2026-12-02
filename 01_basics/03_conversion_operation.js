let score = "33" // 33baj , true , null , undefined

console.log(typeof score)

let valueInNumber = Number(score)
console.log(typeof valueInNumber)

// 33 = 33
//"33abc" = nan
// true = 1
// undefined = 0
// null = 0

let isloggedin = 1

let booleanisloggedin = Boolean(isloggedin)
console.log(booleanisloggedin)

// 1 => true ; 0 => false
// " " => false
// "shaurya" => true

let somenumber = 33

let stringnumber = String(somenumber)
console.log(stringnumber)
console.log(typeof stringnumber)

//--------------OPERATIONS----------------
let value = 3
let negvalue = -value
console.log(negvalue)

// console.log(2+3)
// console.log(2-2)
// console.log(2*3)
// console.log(2/2)
// console.log(2**2)
// console.log(2%2)
// console.log(3+3)

let str1 = "hello"
let str2 = "shaurya"
let str = str1+str2
console.log(str)

//incorrect
console.log("1" + 2)
console.log(1+"2")
console.log("1"+ 2+2)
console.log(1+2+"2")
// correct - use brackets
console.log((1+2)*3%3)

console.log(+true)
//console.log(true+)
console.log(+"")