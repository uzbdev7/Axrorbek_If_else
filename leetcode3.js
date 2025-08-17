function sortPeople(names, heights){
    let people = [];

    for (let i = 0; i < names.length; i++) {
        people.push({ name: names[i], height: heights[i] });
    }

    people.sort((a, b) => b.height - a.height);

    let result = [];
    for (let person of people) {
        result.push(person.name);
    }

    return result;
}

let n = Number(prompt("Nechta odam borligini kiriting:"));

let names = [];
let heights = [];

for (let i = 0; i < n; i++) {
    let name = prompt(`Odam ${i+1} ismini kiriting:`);
    let height = Number(prompt(`${name}ning bo'yini kiriting:`));
    names.push(name);
    heights.push(height);
}

console.log(sortPeople(names, heights));
