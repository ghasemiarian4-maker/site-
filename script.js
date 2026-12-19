let library = ["anime" , "romance" , "horror nights" , "one day" , "another day alone" , "silent night" , "a dead's wish"]
let list = document.getElementById("list");

function showlibrary(){
    list.innerHTML="";
    for (i=0 ; i < library.length ; i++){
      let li = document.createElement("li");
      li.textContent = library[i];
      list.appendChild(li);
    }
}
document.getElementById("addBtn").onclick = function (){
    let newbook = document.getElementById("Bname").value.trim();
    if (newbook!==""){
        library.push(newbook);
    } else {
        alert ("enter the name of your book!")
    }
    showlibrary();
}
showlibrary();