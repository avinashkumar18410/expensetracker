  let item=document.getElementById("cart")
    let btn=document.getElementById("click")
    btn.addEventListener("click",function(){
         let heading=document.createElement("h2")
         heading.innerText="Redtape was added to cart"
         let price=document.createElement("p")
         price.innerText="$999"
         item.appendChild(heading)
         item.appendChild(price)
    })