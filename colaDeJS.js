"use strict"

var cu = 3e-1; // e = *10^x
console.log(cu)

var bina = 0b01001010;
console.log(bina)

console.log(`${cu} mais ${bina}`)

let river = "Mekong";
let character = river.charAt(2); // .charAt = string[indice]
let lenght = river.lenght(); // -> 6
let pedaco = river.slice(0,3); // -> "Meko"
console.log(character); // -> k


// Declaração de objetos (listas e dicionarios)
let  testObj  =  {
	nr:  600,
	str:  "text"
}; // Dicionario

// Como chamar as chaves de um dicionário
console.log(testObj.nr);  //  ->  600       nomeDoDicionario.chave
console.log(testObj.str);  //  ->  text

let  user1  =  {
         name:  "Calvin",
         surname:  "Hart",
         age:  66,
         email:  "CalvinMHart@teleworm.us"
};
   
let  user2  =  {
         name:  "Mateus",
         surname:  "Pinto",
         age:  21,
         email:  "MateusPinto@dayrep.com"
}; // outro exemplo

//  Chamando os valores do dicionário
console.log(user1.name);  //  ->  Calvin
console.log(user2.name);  //  ->  Mateus
   
console.log(user1.age);  //  ->  66
user1.age  =  67;
console.log(user1.age);  //  ->  67
   
console.log(user2.phone);  //  ->  undefined
user2.phone  =  "904-399-7557";
console.log(user2.phone);  //  ->  904-399-7557

delete user2.phone; // equivalente ao pop

// Lista e manipulação de lista
let  days  =  ["Sun",  "Mon",  "Tue",  "Wed",  "Thu",  "Fri",  "Sat"];
console.log(days[0]);  //  ->  Sun
console.log(days[2]);  //  ->  Tue
console.log(days[5]);  //  ->  Fri
   
days[0]  =  "Sunday";
console.log(days[0]);  //  ->  Sunday
   
let  emptyArray  =  [];
console.log(emptyArray[0]);  //  ->  undefined

// Matriz:
let  names  =  [["Olivia",  "Emma",  "Mia",  "Sofia"],  ["William",  "James",  "Daniel"]];
console.log(names[0]);  //  ->  ["Olivia",  "Emma",  "Mia",  "Sofia"]
console.log(names[0][1]);  //  ->  Emma
console.log(names[1][1]);  //  ->  James
   
let  femaleNames  =  names[0];
console.log(femaleNames[0]);  //  ->  Olivia
console.log(femaleNames[2]);  //  ->  Mia

// Usando lista pra guardar dicionários
let  users  =[  
         {
                 name:  "Calvin",
                 surname:  "Hart",
                 age:  66,
                 email:  "CalvinMHart@teleworm.us"
         },
         {
                 name:  "Mateus",
                 surname:  "Pinto",
                 age:  21,
                 email:  "MateusPinto@dayrep.com"
         }
];
   
console.log(users[0].name);  //  ->  Calvin
console.log(users[1].age);  //  ->  21

// comparando variaveis com tipos
console.log(days instanceof Array); // -> true
console.log(day instanceof Array); // -> false

// pegando o indice porra XD
console.log(names.indexOf("Mateo"));  //  ->  2
console.log(names.indexOf("Victor"));  //  ->  -1

// push = append (ultimo da lista)
names.push("Amelia");
console.log(names.length); // -> 5
console.log(names); // - > ["Olivia", "Emma", "Mateo","Samuel", "Amelia"]

// unshift = append mas colocando no primeiro item da lista
let  names  =  ["Olivia",  "Emma",  "Mateo",  "Samuel"];
console.log(names.indexOf("Mateo"));  //  ->  2
console.log(names.indexOf("Victor"));  //  ->  -1

// pop remove o ultimo da lista
let  names=  ["Olivia",  "Emma",  "Mateo",  "Samuel"];
console.log(names.length);  //  ->  4
   
let  name  =  names.pop();
console.log(names.length);  //  ->  3
console.log(name);  //  ->  Samuel
console.log(names);  //  ->  ["Olivia",  "Emma",  "Mateo"]

//  shift remove o primeiro item da lista
let  names  =  ["Olivia",  "Emma",  "Mateo",  "Samuel"];
console.log(names.length);  //  ->  4
   
let  name  =  names.shift();
console.log(names.length);  //  ->  3
console.log(name);  //  ->  Olivia
console.log(names);  //  ->  ["Emma",  "Mateo",  "Samuel"]

// Reverse inverte a lista (durr)
let  names  =  ["Olivia",  "Emma",  "Mateo",  "Samuel"];
   
names.reverse();
console.log(names);  //  ->  ["Samuel",  "Mateo",  "Emma",   "Olivia"]

// Slice corta a lista com um argumento inicial e final (como range)
let  names  =  ["Olivia",  "Emma",  "Mateo",  "Samuel"];
   
let  n1  =  names.slice(2);
console.log(n1);  //  ->  ["Mateo",  "Samuel"]
   
let  n2  =  names.slice(1,3);
console.log(n2);  //  ->  ["Emma",  "Mateo"]
   
let  n3  =  names.slice(0,  -1);
console.log(n3);  //  ->  ["Olivia",  "Emma",  "Mateo"]
   
let  n4  =  names.slice(-1);
console.log(n4);  //  ->  ["Samuel"]
   
console.log(names);  //  ->  ["Olivia",  "Emma",  "Mateo",   "Samuel"]

// Concat soma a segunda array à primeira
let  names  =  ["Olivia",  "Emma",  "Mateo",  "Samuel"];
let  otherNames  =  ["William",  "Jane"];
let  allNames  =  names.concat(  otherNames);
   
console.log(names);  //  ->  ["Olivia",  "Emma",  "Mateo",   "Samuel"]
console.log(otherNames);  //  ->  ["William",  "Jane"]
console.log(allNames);  //  ->  ["Olivia",  "Emma",  "Mateo",   "Samuel",  "William",  "Jane"]

//Comentarios com mais de uma linha
/*
         This  is  a  block
         comment  and  it  can
         span  multiple  lines
   
         So  this  code  won't  be  executed
         console.log("Hello,  World!");
*/
   
// Comentarios dentro de codigo (com inicio e fim)
let  x  /*  because  no  better  name  */  =  42;
console.log(x);

// OBS: Blocos são ignorados sem condições ou funções que os fazem ser executados

// É possivel declarar mais de uma variavel ao memo tempo igualando todas elas ao mesmo valor
let year = 2050;
year = 2051;
let newYear = year = 2052;

// para definir um ternário segue a seguinte  formula: (condição) ? resultadoTrue : resultadoFalse
let number = prompt("Enter a random number");
alert(number > 90 && number < 110 ? "Bingo!" : "Miss")

// JS usa "of" enquanto python usa "in"
let cities = [
    { name: "New York", population: 18.65e6 },
    { name: "Cairo", population: 18.82e6 },
    { name: "Mumbai", population: 19.32e6 },
    { name: "São Paulo", population: 20.88e6 },
    { name: "Mexico City", population: 21.34e6 },
    { name: "Shanghai", population: 23.48e6 },
    { name: "Delhi", population: 25.87e6 },
    { name: "Tokyo", population: 37.26e6 }
];
for (let city of cities) {
    if (city.population > 20e6) {
     console.log(`${city.name} (${city.population})`);
    }
}

//Ao inves de items no python é entries
const user = { name: "Alice", age: 30, role: "Admin" };

for (const [key, value] of Object.entries(user)) {
  console.log(`${key}: ${value}`);
}

// É possivel que um bloco de codigo funcione pra mais de um case:
let gate = prompt("Choose gate: a, b, or c");
let win = false;
switch (gate) {
    case "a":
    case "A":
    case 1:
    case "1":
     alert("Gate A: empty");
     break;
    case "b":
    case "B":
    case 2:
    case "2":
     alert("Gate B: main prize");
     win = true;
     break;
    case "c":
    case "C":
    case 3:
    case "3":
     alert("Gate C: empty");
     break;
    default:
     alert("No gate " + String(gate));
}
if (win) {
    alert("Winner!");
}

// declarando funções
function functionName() {
   code
}

// Tratamento de erro com parametros e condicional na função
function getMeanTemp(temperatures) {
     if (!(temperatures instanceof Array)) {
         return NaN;
     }
     let sum = 0;
     for (let i = 0; i < temperatures.length; i++) {
         sum += temperatures[i];
     }
     return sum / temperatures.length;
}
console.log(getMeanTemp(10));       // -> NaN
console.log(getMeanTemp([10, 30])); // -> 20

// Metodos de fazer fatorial:
function factorial (n) { // 1 Método
     let result = 1;
     while (n > 1) {
         result *= n;
         n--;
     }
     return result;
}
console.log(factorial(6)); // -> 720

function factorial (n) { // 2 Método
     return n > 1 ? n * factorial(n - 1) : 1;
}
console.log(factorial(6)); // -> 720

// função callback (chamar funçao dentro da ota)
function add(a, b) {
     return a + b;
}
function multiply(a, b) {
     return a * b;
}
function operation(func, first, second) {
     return func(first, second);
}
console.log(operation(add, 10, 20)); // -> 30
console.log(operation(multiply, 10, 20)); // -> 200

