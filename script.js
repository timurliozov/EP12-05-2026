//Task 1
function celsiusToFahrenheit(celsius)
    {
        return (celsius * 9 / 5) + 32;
    }

console.log(celsiusToFahrenheit(0));
console.log(celsiusToFahrenheit(25));

//Task 2
function isPrime(n)
{
    if (n <= 1)
    {
            return false;
    }

    for (let i = 2; i < n; i++)
    {
        if (n % i === 0)
        {
            return false;
        }
    }
  return true;
}

console.log(isPrime(7));
console.log(isPrime(10));
console.log(isPrime(2));

//Task 3
function doubleArray(arr)
{
    return arr.map(num => num * 2);
}

console.log(doubleArray([1, 2, 3]));

//Task 4
function countOccurrences(arr, value)
{
    let count = 0;
    for (let item of arr)
    {
        if (item === value)
        {
            count++;
        }

    }
    return count;
}

console.log(countOccurrences([1, 2, 2, 3, 2, 4], 2));
console.log(countOccurrences(['a', 'b', 'a', 'c'], 'a'));

//Task 5
function getObjectKeys(obj)
{
    return Object.keys(obj);
}

console.log(getObjectKeys({ name: 'Alice', age: 25 }));
console.log(getObjectKeys({ a: 1, b: 2, c: 3 }));

//Task 6
function mergeObjects(obj1, obj2)
{
    return { ...obj1, ...obj2 };
}

console.log(mergeObjects({ a: 1, b: 2 }, { b: 3, c: 4 }));

//Task 7
function addListItem()
{
    const list = document.getElementById("myList");
    const newItem = document.createElement("li");
    newItem.textContent = "New Item";
    list.appendChild(newItem);
}

document
    .getElementById("addButton")
    .addEventListener("click", addListItem);