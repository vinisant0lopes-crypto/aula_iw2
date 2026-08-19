import {buscarDados} from './script2.js'


// primeira versão
let url = 'https://fakestoreapi.com/users'

let resp = await fetch(url)
let dados = await resp.json()
console.log(dados)

//segunrda versão
let dados2 = await buscarDados('https://fakestoreapi.com/carts')
console.log(dados2)