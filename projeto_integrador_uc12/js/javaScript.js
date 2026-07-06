const foto = document.getElementById("foto");
const nomeArquivo = document.getElementById("nomeArquivo");

foto.addEventListener("change", function(){

    if(foto.files.length > 0){
        nomeArquivo.style.display = "block";
        nomeArquivo.textContent = "Imagem selecionada: " + foto.files[0].name;
    }else{
        nomeArquivo.style.display = "none";
    }

});