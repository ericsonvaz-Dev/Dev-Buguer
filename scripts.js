
const list = document.querySelector('ul');
const menuShowAll = document.querySelector('.show-all');
const menuMapAll = document.querySelector('.map-all');
const sumItens = document.querySelector('.sum-all');
const filterItens = document.querySelector('.filter-all');

function formatCurrency(value) {
    const newValue = value.toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL',

    })
     return newValue;
}

function showAll(productsArray) {
    let myLi = ''; // string vazia para concatenar os itens
    productsArray.forEach((product) => { // percorrendo o array de produtos
        myLi += ` 
  <li>
    <img src=${product.src}></img>
    <p>${product.name}</p>
    <p class='price'> ${formatCurrency(product.price)}</p>
  </li>
  `
    })
    list.innerHTML = myLi; // inserindo os itens no HTML
}

function mapAllItens() {
    const newPrices = menuOptions.map((product) => ({ // retornando um novo objeto com o preço atualizado
        ...product, // spread operator para copiar as propriedades do objeto original
        price: product.price * 0.9, // applying a 10% discount
    }));
    showAll(newPrices);
}

function sumAllItens() {
    const total = menuOptions.reduce((acc, product) => acc + product.price, 0)
    list.innerHTML = ` 
  <li>
    <p> O valo Total de todos os itens do menu é de ${formatCurrency(total)}</p>
  </li>
  `
}

function filterAllItens() {
    const veganItems = menuOptions.filter((product) => product.vegan);
    showAll(veganItems);
}
    


menuShowAll.addEventListener('click', () => showAll(menuOptions)); // chamando a função showAll ao clicar no botão
menuMapAll.addEventListener('click', mapAllItens);
sumItens.addEventListener('click', sumAllItens);
filterItens.addEventListener('click', filterAllItens);
