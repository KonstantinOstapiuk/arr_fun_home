//1 напиши функцию sayHello, которая принимает имя и возвращает строку: "Привет, {имя}!".
const sayHello = (name) => {return `Привет, ${name}`}
console.log(sayHello('Jak'))

//2 напиши стрелочную функцию multiply, которая принимает два числа и возвращает их произведение.  
const multiply = (a,b) => {return a*b}
console.log(multiply(5,2))

//3 дан массив чисел [1, 2, 3, 4]. С помощью .map() верни новый массив, где все числа умножены на 2.
const arrNum = arr => arr.map(el => el*2)
console.log(arrNum([1, 2, 3, 4]))

//4 дан массив слов ["cat", "dog", "bird"]. С помощью .map() верни массив длин этих слов.
const arraAnimals = arr => arr.map(el => el.length)
console.log(arraAnimals(["cat", "dog", "bird"]))

//5 дан массив слов ["apple", "banana", "kiwi"]. Верни массив, где каждое слово в верхнем регистре.
const arrFruit = arr => arr.map(el => `${el[0].toUpperCase()}${el.slice(1)}`)
console.log(arrFruit(["apple", "banana", "kiwi"]))

