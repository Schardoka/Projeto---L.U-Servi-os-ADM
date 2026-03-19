const container = document.getElementById("menus");

const imagens = {
    pessoa: { menu: "menu1", quadrado: "quadrado1" },
    imoveis: { menu: "menu2", quadrado: "quadrado2" },
    iptu: { menu: "menu3", quadrado: "quadrado3" },
    outros: { menu: "menu4", quadrado: "quadrado4" }
};

function mostrarElementos(id) {
    Object.keys(imagens).forEach(key => {
        const { menu, quadrado } = imagens[key];
        if (key === id) {
            document.getElementById(menu).style.display = "flex";
            document.getElementById(quadrado).style.display = "block";
        }
    });
}

function esconderElementosNaoCorrespondentes(id) {
    Object.keys(imagens).forEach(key => {
        if (key !== id) {
            const { menu, quadrado } = imagens[key];
            document.getElementById(menu).style.display = "none";
            document.getElementById(quadrado).style.display = "none";
        }
    });
}

Object.keys(imagens).forEach(id => {
    const imagem = document.getElementById(id);
    
    imagem.addEventListener("mouseenter", () => {
        mostrarElementos(id);
    });
    
    imagem.addEventListener("mouseenter", () => {
        esconderElementosNaoCorrespondentes(id);
    });
});
