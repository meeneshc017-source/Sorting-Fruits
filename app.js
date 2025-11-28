let fruit = ["🍎", "🍊", "🍎", "🍎", "🍊","🍎", "🍊", "🍎", "🍎", "🍊","🍎", "🍊", "🍎", "🍎", "🍊","🍎", "🍊", "🍎", "🍎", 
  "🍊","🍊", "🍎", "🍎", "🍊","🍊", "🍎", "🍎", "🍊","🍊", "🍎", "🍎", "🍊","🍊", "🍎", "🍎", "🍊","🍊", "🍎", "🍎", "🍊",
  "🍊", "🍎", "🍎", "🍊","🍊", "🍎", "🍎", "🍊","🍊", "🍎", "🍎", "🍊","🍊", "🍎", "🍎","🍊","🍊", "🍎", "🍎", "🍊","🍊", 
  "🍎", "🍎", "🍊","🍊", "🍎", "🍎", "🍊","🍊", "🍎", "🍎", "🍊","🍊", "🍎", "🍎", "🍊"]
let appleShelf = document.getElementById("apple-shelf")
let orangeShelf = document.getElementById("orange-shelf")
let myBtn=document.getElementById("btn")
let fruitShelf=document.getElementById("fruit-shelf")

function fruitSelf() {
    for(i=0;i<fruit.length;i++){
        if(fruit[i] === "🍎") {
      appleShelf.textContent+= "🍎";
        } else{
            orangeShelf.textContent += "🍊";
        }
          fruit.pop();
          fruit.splice(fruit.length,fruit.length-i-1);
          fruitShelf.innerHTML =fruit.join(" ")+"</br>"+fruit.length + " fruits left !"+"</br>"+ "\n"+"Click the button to put fruits on the shelves";
          
}

}

 fruitShelf.innerHTML = fruit.join(" ")+"</br>"+fruit.length + " fruits left !"+"</br>"+"Click the button to put fruits on the shelves"+"</br>"+"Fruits will decrease on every click";


 myBtn.addEventListener("click" , fruitSelf)
  