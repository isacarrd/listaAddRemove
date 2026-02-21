/* 

FUNÇÕES DESSA PEQUENA APLICAÇÃO:
#haverá apenas um texto acompanhado de um botão '-' e '+'
# ao clicar no '+', um container será criado e adicionado numa lista imaginária
# só poderão ter 3 itens nessa lista, ao atingir os 3 itens, o botão '+' será desativado
# o botão '-' só será ativado quando existir itens na lista
# elemento div#lista só aparece quando existir item na lista

*/

const caixa = document.getElementById('caxao')
const divLista = document.getElementById('lista')
const botaoRemover = document.getElementById('remover')
const botaoAdicionar = document.getElementById('adicionar')

function acionandoBotoes() {
  if (divLista.children.length === 0 || divLista.children.length < 3) {
    botaoRemover.disabled = true
    botaoAdicionar.disabled = false
  }
  if (divLista.children.length === 3) {
    botaoAdicionar.disabled = true
  }
  if (divLista.children.length > 0) {
    botaoRemover.disabled = false
  }
}

acionandoBotoes()
botaoAdicionar.addEventListener("click", (evt) => {
  evt.preventDefault()
  adicionandoElementos()
  acionandoBotoes()

  divLista.style.visibility = 'visible'

})

botaoRemover.addEventListener("click", (evt) => {
  evt.preventDefault()
  divLista.removeChild(divLista.lastChild)
  if (divLista.children.length === 0) {
    divLista.style.visibility = 'hidden'
  }
  acionandoBotoes()
})


function adicionandoElementos() {
  /* Div Lista */
  let itemLista = document.createElement('div')
  itemLista.setAttribute('class', 'item-lista')

  /* Div Texto */
  const textos = document.createElement('div')
  textos.setAttribute('class', 'textos')

  /* Textos */
  const h2 = document.createElement('h2')
  h2.innerText = 'Item da Lista'
  const p = document.createElement('p')
  p.innerText = 'Este é um item adicionado à lista.'


  textos.append(h2, p)
  itemLista.appendChild(textos)
  divLista.appendChild(itemLista)
}

