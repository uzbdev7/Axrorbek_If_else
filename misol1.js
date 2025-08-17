function getFirst(array){
    return array[0]
}

let n = Number(prompt("massiv nechta elementdan iborat bo'lsin:>>"))
let array = []

for (let i = 0; i < n; i++) {
    let el
    array.push(el = Number(prompt(`massivni ${i+1}-elementini kiriting:>>`)))
}

console.log(getFirst(array))
