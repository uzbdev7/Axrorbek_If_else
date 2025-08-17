function fiftyThirtyTwenty(son){
    let object = {
        Ilm:son*0.5,
        harajat:son*0.3,
        kelajak:son*0.2
    }
    alert(typeof object)
    return object
}
let son = +prompt("son kiriting:>>")

alert(fiftyThirtyTwenty(son))