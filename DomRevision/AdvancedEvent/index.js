function check(arr, charr) {
    let set = new Set(arr);

    for (let ch of charr) {
        if (!set.has(ch)) {
            return false;
        }
    }
    return true;
}

let arr = ['a', 'j', 'k', 'l', 'i', 'p', 'o'];
let charr = ['p', 'm', 'o'];

console.log(check(arr, charr));