let url = 'https://fakestoreapi.com/users'

let resp = await fetch(url)
let dados = await resp.json()

let trs = document.querySelectorAll(' tbody tr')

for (let i = 1; i < trs.length; i++) {
    let linha = trs[i].children
    let index = i - 1
    console.log(linha[0])
    linha[0].textContent = dados[index].id
    linha[1].textContent = dados[index].address.city
    linha[2].textContent = dados[index].name.firstname
    linha[3].textContent = dados[index].email
}