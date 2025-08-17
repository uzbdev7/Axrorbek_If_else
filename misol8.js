function arrBetween(num1, num2, array) {
    let result = []
    for (let el of array) {
        if (el > num1 && el < num2) {  
            result.push(el)
        }
    }
    return result
}

let son1 = +prompt("1-sonni kiriting:>>")
let son2 = +prompt("2-sonni kiriting:>>")

let n = +prompt("Massiv nechta elementdan iborat bolishi kerak:>>") 
let array = []

for(let i=0; i < n; i++){
    let el
    array.push(el=+prompt(`Massivni ${i+1}-elementini kiriting:>>`))
}

console.log(arrBetween(son1,son2,array)) 
