
const liste = document.querySelector('.liste')

let tasks = localStorage.getItem('tache')
    if(tasks){
      let parsedtasks = JSON.parse(tasks)
      parsedtasks.forEach(text => {
        création(text)
  }) 
      }


      
  function Createtag(tag, className , content){
    const element = document.createElement(tag);
    if(className) element.className = className;
    if(content) element.textContent = content;
    return element;}

  function inputvalue(){
    const input = document.querySelector('.todolist .ajout input')
    let text = input.value
   
    création(text)
    savetasktolocalstorage(text)
    input.value = ''
  }
function création(text){
  const div = Createtag('div', '')
  const h4 = Createtag('p','', text)
   const btretirer = Createtag('button','btr', 'retirer' )
  liste.appendChild(div)
  div.appendChild(h4)
  div.appendChild(btretirer)
  btretirer.addEventListener('click', function rétiré(){
    this.parentElement.remove()
    deletetaskftomlocalstorage(text)
  })
}
function savetasktolocalstorage(text){
    let table = JSON.parse(localStorage.getItem('tache')) || [];
    table.push(text)
    console.log(table)
    localStorage.setItem('tache', JSON.stringify(table))
  }
  function deletetaskftomlocalstorage(textaremove){
  let table = JSON.parse(localStorage.getItem('tache')) || [];
  for(let i = 0; i < table.length; i++){
    if(table[i] == textaremove){
      table.splice(i, 1)
      break;
    }
  }
  localStorage.setItem('tache',JSON.stringify(table))
}

  
  


   
