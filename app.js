
   let totalbudget = 0
   let totalExpence = 0




function getinputval(){
       let input = document.querySelector(".input")

       if(input.value === ""){
        alert("plase Fill the Budget amount")
           return
        }

        // if(input.value === 0){
        //    alert("please fill it")
        //    return
        // }
        
        if(totalbudget !== 0){
          let check = window.confirm("Budget alredy set so you are try reset ?") 
          if(!check)
            return
        }


      totalbudget  =  Number(input.value)
  
      let bugdet = document.querySelector(".Budget")
      bugdet.textContent = totalbudget
      input.value = ""


  }

   


function checkAmount(){



  let title  = document.querySelector(".title-input").value 
  let cost = document.querySelector(".cost-input").value


  if(title === "" || cost === ""){
    alert("please fill both inputs value")
    return
  }

  if(totalbudget === 0 ){
    alert("Fill the Budget 1st")
    return
  }

   if(!isNaN(title)){
          alert("Only Numbers not valid")
        return
        }

  let listContainer = document.querySelector(".list-container")
    

  let item = document.createElement("div")



  item.innerHTML = `<p> ${title} </p>
                    <p> ${cost} </p>
                     <button><i class="fa-solid fa-pen-to-square"></i></button>
                     <button ><i class="fa-solid fa-trash"></i></button>
  `
listContainer.appendChild(item)
item.children[3].onclick = function(){
   totalExpence = totalExpence - Number(cost)
   document.querySelector(".Expence").innerText = totalExpence
    document.querySelector(".Balance").innerText = totalbudget - totalExpence
    item.remove()
}



document.querySelector(".title-input").value  = ""
 document.querySelector(".cost-input").value = ""
  totalExpence = totalExpence + Number(cost)
 document.querySelector(".Expence").textContent = totalExpence
 document.querySelector(".Balance").textContent = totalbudget - totalExpence




 
item.children[2].onclick = function(){

let updatedTitle = document.querySelector(".title-input").value = title
let updatedCost = document.querySelector(".cost-input").value = cost

totalExpence = totalExpence - Number(cost)
item.remove()
 
}

}
