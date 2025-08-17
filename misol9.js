function check(num1,array) {
        if (array.includes(num1)) {  
            return true
        }else{
            return false
        }
}

let son = +prompt("sonni kiriting:>>")
let n = +prompt("Massiv nechta elementdan iborat bolishi kerak:>>") 

let array = []
for(let i=0; i < n; i++){
    let el
    array.push(el=+prompt(`Massivni ${i+1}-elementini kiriting:>>`))
}

console.log(check(son,array)) 
