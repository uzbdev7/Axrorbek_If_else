function search(array,son){
   for(let key of array){
        if(key == son){
            return array.indexOf(key)
        }
   }
   return -1
}

let n = Number(prompt("massiv nechta elementdan iborat bo'lsin:>>"))
let array = []

for (let i = 0; i < n; i++) {
    let el
    array.push(el = Number(prompt(`massivni ${i+1}-elementini kiriting:>>`)))
}
let son = Number(prompt("1 ta son kiriting:>>"))
console.log(search(array,son))
