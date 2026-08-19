

let urlCarts = 'https://fakestoreapi.com/carts'
let urlProdutos = 'https://fakestoreapi.com/products'

let extrairCarts = await fetch('https://fakestoreapi.com/carts')
let extrairProdutos = await fetch('https://fakestoreapi.com/products')

let dadosCarts = extrairCarts.json()
let dadosProdutos = extrairProdutos.json()

console.log(dadosCarts)
console.log(dadosProdutos)