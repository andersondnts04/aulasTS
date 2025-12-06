let age: number = 28;

console.log(age);

let id: number[] = [1,2,3,4,5];
let nome: String[] = ['Ander','Maria','João'];
let idade: number[] = [28,40,39];
idade = [23]
console.log(id);
console.log(nome);
console.log(idade)
const player: [string, number][]=[
    ["ander",3],
    ["joseph", 4],
    ["mary", 5]
];

console.log(player)

const productId: [String | number | boolean] []=[
    ["usuario2334"],
    [4],
    [true]

];

console.log(productId)

enum direction {
    up=5,
    down=4,
    left="esquerda",
    right="direita"
}
const Direction=direction.up

console.log(Direction)

let nomespersons: String[]=[
    "anderson",
    "joseph"
]
console.log(nomespersons)

let users: [String, number][]=[
    ["luchaos",38],
    ["julio",34],
    ["cesar",26]
]
console.log(users)