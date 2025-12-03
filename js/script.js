document.addEventListener('DOMContentLoaded', function() {
    // 1. Seleciona o elemento principal onde o idioma é exibido.
    const dropboxLang = document.querySelector('.dropbox-lang');
    // 2. Seleciona todos os links dentro do menu dropdown.
    const langLinks = document.querySelectorAll('.lang-menu ul li a');
    
    // Verifica se os elementos existem para evitar erros
    if (!dropboxLang || langLinks.length === 0) {
        return;
    }

    // Adiciona um listener de clique a cada link de idioma
    langLinks.forEach(link => {
        link.addEventListener('click', function(event) {
            event.preventDefault(); 
            
            // Obtém o nome do idioma (ex: "Inglês")
            const newLangText = this.textContent.trim();
            
            // Obtém o código do idioma (ex: "us" ou "es") a partir da classe do link
            const newLangCode = this.className; 

            // 3. Atualiza o texto do idioma principal
            dropboxLang.textContent = newLangText;

            // 4. Atualiza a bandeira (remoção e adição de classe)

            // Remove todas as classes de idioma (lang-pt, lang-us, lang-es)
            dropboxLang.classList.remove('lang-pt', 'lang-us', 'lang-es');

            // Adiciona a nova classe, que o CSS usará para exibir a bandeira correta
            // Exemplo: se newLangCode for 'us', adiciona a classe 'lang-us'
            dropboxLang.classList.add(`lang-${newLangCode}`); 
        });
    });
});