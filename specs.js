

localStorage.setItem('chave','valor') //Guardar dados no LocalStorage ( se existir altera o valor)

localStorage.getItem('chave') //Pegar dados no LocalStorage

localStorage.removeItem('chave') //remover dados no LocalStorage

localStorage.clear() //Limpar Tudo LocalStorage
/*
Para guardar listas no *localStorage*, você precisa lembrar que ele só aceita strings.
 Por isso usamos o JSON para converter arrays ou objetos em texto antes de salvar, 
e depois reconverter quando for usar. Se não fizermos ele salva apenas como uma string 
*/

//Inserir Lista no localStorage Transformando ela em String primeiro:
let frutas=['banana', 'manga', 'abacate']

localStorage.setItem("listafrutas", JSON.stringify(frutas));

//Buscar a Lista de frutas no LocalStorage e transforma-las em array:

let pegarFrutas = JSON.parse(localStorage.getItem("frutas"))
console.log(pegarFrutas)


        let novaFruta = [{
                id:Date.now(),
                nome: nome.value,
                cor: cor.value,
                sabor: sabor.value,
                origem: origem.value

            }]

            



























let table= document.querySelector('table')


let nome= document.querySelector('#nome')
let cor= document.querySelector('#cor')
let sabor= document.querySelector('#sabor')
let origem= document.querySelector('#origem')


//Buscat todos os dados
buscarDados();



//let frutasPegas=JSON.parse(localStorage.getItem('frutas'))
function buscarDados(){
let frutasPegas= JSON.parse(localStorage.getItem('frutas'))
table.innerHTML='';
table.innerHTML=`
        <tr>
            <th>ID</th>
            <th>Fruta</th>
            <th>Cor</th>
            <th>Sabor</th>
            <th>Origem</th>
            <th class="apagar">Apagar</th>

        </tr>
        `;
         

frutasPegas.forEach(fruta => {

 
    table.innerHTML+=`
                    <tr>
                        <td>${fruta.id}</td>
                        <td>${fruta.nome}</td>
                        <td>${fruta.cor}</td> 
                        <td>${fruta.sabor}</td> 
                        <td>${fruta.origem}</td>
                        <td class="apagar" onclick="apagar(${fruta.id})"><button id="btnApagar">del</button></td>
                    </tr>`
  
});
}
function salvarFruta(){
    //Criar um identificadorUnico
    idnovo= Date.now();

    //Criar uma novo objecto para ppor dentro do objecto frutas
    let novaFruta={id:idnovo,nome:nome.value,cor:cor.value,sabor:sabor.value,origem:origem.value}

    // Verificar se existe a chave "tabelaFrutas:

if (localStorage.getItem("frutas") == null) {
  
    // Ainda não existe essa lista 
    //Então cria criaremos essa lista com os dados digitados dentro:
    
    let todasFrutas=[novaFruta]
    localStorage.setItem('frutas',JSON.stringify(todasFrutas))

} 
else {
  // A lista de frutas existe no localStorage!

    //pegar as o JSON passado pra string
    let frutasPegas= JSON.parse(localStorage.getItem('frutas'))

    frutasPegas.push(novaFruta)

    localStorage.setItem('frutas',JSON.stringify(frutasPegas))
}
    buscarDados()

    
}

function apagar(id){
    let frutasPegas= JSON.parse(localStorage.getItem('frutas'))
    let pegarFrutasMenosADeletada= frutasPegas.filter(fruta => fruta.id != id)
    console.log(pegarFrutasMenosADeletada)
     localStorage.setItem('frutas',JSON.stringify(pegarFrutasMenosADeletada))

     //MOSTRAR DADOS
         buscarDados()

}


/*
let table= document.querySelector('table')

let nome= document.querySelector('#nome')
let cor= document.querySelector('#cor')
let sabor= document.querySelector('#sabor')
let origem= document.querySelector('#origem')

function addNewLine(){
    //Criar tr(linha)
    let newline= document.createElement('tr')
            //Criar um td (celula)
let newFruta=document.createElement('td');
let newCor=document.createElement('td');
let newSabor=document.createElement('td');
let newOrigem=document.createElement('td');
 .value=='' || sabor.value=='' || origem.value == ''){ 
        alert("Preencha todos as entradas de texto")
    }
    else{

      
        newFruta.innerText=fruta.value; .value;
        newSabor.innerText=sabor.value;
        newOrigem.innerText=origem.value;

        newline.appendChild(newFruta)
        newline.appendChild(newCor)
        newline.appendChild(newSabor)
        newline.appendChild(newOrigem)

        table.appendChild(newline)

    }   
}

*/



