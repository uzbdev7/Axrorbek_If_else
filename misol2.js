function getEvenvalue(array){
    let arr = []
    for(key of array){
        if( key % 2 == 0){
            arr.push(key)
        }
    }
    return arr
}

let n = Number(prompt("massiv nechta elementdan iborat bo'lsin:>>"))
let array = []

for (let i = 0; i < n; i++) {
    let el
    array.push(el = Number(prompt(`massivni ${i+1}-elementini kiriting:>>`)))
}

console.log(getEvenvalue(array))