function sumArr(arr){
    let sum = 0
    for(i of arr){
        sum += i
    }
    return `Natija: ${sum}`
}

let n = +prompt("Massiv nechta elementdan iborat bolishi kerak:>>") 
let array = []

for(let i=0; i < n; i++){
    let el
    array.push(el=+prompt(`Massivni ${i+1}-elementini kiriting:>>`))
}
alert(sumArr(array))
