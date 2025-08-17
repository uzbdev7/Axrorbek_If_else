function increaseItems(array){
    let arr = []
    for(key of array){
        arr.push(key+1)
    }
    return arr
}

let n = Number(prompt("massiv nechta elementdan iborat bo'lsin:>>"))
let array = []

for (let i = 0; i < n; i++) {
    let el
    array.push(el = Number(prompt(`massivni ${i+1}-elementini kiriting:>>`)))
}
console.log(increaseItems(array))
