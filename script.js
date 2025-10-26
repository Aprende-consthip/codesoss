
// --- LÓGICA DE TRADUCCIÓN ---
const translations = {
    es: {
        name: "Español",
        flag: "es",
        title: "Sora Codes Generator",
        subtitle: "Esta plataforma se mantiene gracias a los acortadores y a los códigos que nos envían nuestros usuarios.",
        reminder: "Recuerda que cuando ya tengas acceso, puedes compartir tu código para agregarlo a la plataforma y que más personas puedan usar Sora.",
        generateButton: "Generar Código",
        generating: "Generando...",
        generateAnother: "Generar Otro Código",
        copied: "¡Copiado!",
        congratsTitle: "¡Felicidades!",
        congratsSubtitle: "Has obtenido un código de acceso.",
        copyButton: "Copiar Código",
        providedBy: "Aportado por:",
        anonymous: "Anónimo",
        shareButton: "Compartir mi código",
        shareTitle: "Compartir Código de Acceso",
        shareCodeLabel: "Código de 6 Dígitos",
        shareNameLabel: "Tu Nombre (Opcional)",
        closeButton: "Cerrar",
        sendButton: "Enviar",
        sending: "Enviando...",
        sentSuccess: "¡Código enviado! Gracias.",
        shareCodeError: "El código debe tener 6 dígitos.",
        shareSendError: "Error al enviar. Inténtalo de nuevo.",
        backToGenerator: "Volver al Generador",
        retryNotice: "Si no te funcionó, vuelve a intentarlo, ya que son varios usuarios usando nuestra herramienta." // <-- NUEVA TRADUCCIÓN
    },
    en: {
        name: "English",
        flag: "us",
        title: "Sora Codes Generator",
        subtitle: "This platform is maintained thanks to the shorteners and codes sent by our users.",
        reminder: "Remember that when you have access, you can share your code to add it to the platform so more people can use Sora.",
        generateButton: "Generate Code",
        generating: "Generating...",
        generateAnother: "Generate Another Code",
        copied: "Copied!",
        congratsTitle: "Congratulations!",
        congratsSubtitle: "You have received an access code.",
        copyButton: "Copy Code",
        providedBy: "Provided by:",
        anonymous: "Anonymous",
        shareButton: "Share my code",
        shareTitle: "Share Access Code",
        shareCodeLabel: "6-Digit Code",
        shareNameLabel: "Your Name (Optional)",
        closeButton: "Close",
        sendButton: "Send",
        sending: "Sending...",
        sentSuccess: "Code sent! Thank you.",
        shareCodeError: "Code must be 6 digits.",
        shareSendError: "Error sending. Please try again.",
        backToGenerator: "Back to Generator",
        retryNotice: "If it didn't work, please try again, as many users are using our tool." // <-- NUEVA TRADUCCIÓN
    },
    fr: {
        name: "Français",
        flag: "fr",
        title: "Générateur de Codes Sora",
        subtitle: "Cette plateforme est maintenue grâce aux raccourcisseurs et aux codes envoyés par nos utilisateurs.",
        reminder: "N'oubliez pas que lorsque vous aurez accès, vous pourrez partager votre code pour l'ajouter à la plateforme afin que plus de personnes puissent utiliser Sora.",
        generateButton: "Générer un Code",
        generating: "Génération...",
        generateAnother: "Générer un Autre Code",
        copied: "Copié!",
        congratsTitle: "Félicitations!",
        congratsSubtitle: "Vous avez reçu un code d'accès.",
        copyButton: "Copier le Code",
        providedBy: "Fourni par:",
        anonymous: "Anonyme",
        shareButton: "Partager mon code",
        shareTitle: "Partager le Code d'Accès",
        shareCodeLabel: "Code à 6 chiffres",
        shareNameLabel: "Votre Nom (Optionnel)",
        closeButton: "Fermer",
        sendButton: "Envoyer",
        sending: "Envoi...",
        sentSuccess: "Code envoyé! Merci.",
        shareCodeError: "Le code doit comporter 6 chiffres.",
        shareSendError: "Erreur lors de l'envoi. Veuillez réessayer.",
        backToGenerator: "Retour au Générateur",
        retryNotice: "Si cela n'a pas fonctionné, veuillez réessayer, car de nombreux utilisateurs utilisent notre outil." // <-- NUEVA TRADUCCIÓN
    },
    de: {
        name: "Deutsch",
        flag: "de",
        title: "Sora Code Generator",
        subtitle: "Diese Plattform wird dank der Shortener und der von unseren Benutzern gesendeten Codes gepflegt.",
        reminder: "Denken Sie daran, wenn Sie Zugriff haben, können Sie Ihren Code teilen, um ihn zur Plattform hinzuzufügen, damit mehr Leute Sora nutzen können.",
        generateButton: "Code generieren",
        generating: "Wird generiert...",
        generateAnother: "Anderen Code generieren",
        copied: "Kopiert!",
        congratsTitle: "Glückwunsch!",
        congratsSubtitle: "Sie haben einen Zugangscode erhalten.",
        copyButton: "Code kopieren",
        providedBy: "Bereitgestellt von:",
        anonymous: "Anonym",
        shareButton: "Meinen Code teilen",
        shareTitle: "Zugangscode teilen",
        shareCodeLabel: "6-stelliger Code",
        shareNameLabel: "Dein Name (Optional)",
        closeButton: "Schließen",
        sendButton: "Senden",
        sending: "Senden...",
        sentSuccess: "Code gesendet! Danke.",
        shareCodeError: "Code muss 6-stellig sein.",
        shareSendError: "Fehler beim Senden. Bitte versuche es erneut.",
        backToGenerator: "Zurück zum Generator",
        retryNotice: "Wenn es nicht funktioniert hat, versuchen Sie es bitte erneut, da viele Benutzer unser Tool verwenden." // <-- NUEVA TRADUCCIÓN
    },
    pt: {
        name: "Português",
        flag: "pt",
        title: "Gerador de Códigos Sora",
        subtitle: "Esta plataforma é mantida graças aos encurtadores e aos códigos enviados pelos nossos usuários.",
        reminder: "Lembre-se de que, quando tiver acesso, você pode compartilhar seu código para adicioná-lo à plataforma e más pessoas poderem usar o Sora.",
        generateButton: "Gerar Código",
        generating: "Gerando...",
        generateAnother: "Gerar Outro Código",
        copied: "Copiado!",
        congratsTitle: "Parabéns!",
        congratsSubtitle: "Você recebeu um código de acesso.",
        copyButton: "Copiar Código",
        providedBy: "Fornecido por:",
        anonymous: "Anônimo",
        shareButton: "Compartilhar meu código",
        shareTitle: "Compartilhar Código de Acesso",
        shareCodeLabel: "Código de 6 dígitos",
        shareNameLabel: "Seu Nome (Opcional)",
        closeButton: "Fechar",
        sendButton: "Enviar",
        sending: "Enviando...",
        sentSuccess: "Código enviado! Obrigado.",
        shareCodeError: "O código deve ter 6 dígitos.",
        shareSendError: "Erro ao enviar. Por favor, tente novamente.",
        backToGenerator: "Voltar ao Gerador",
        retryNotice: "Se não funcionou, tente novamente, pois muitos usuários estão usando nossa ferramenta." // <-- NUEVA TRADUCCIÓN
    },
    it: {
        name: "Italiano",
        flag: "it",
        title: "Generatore di Codici Sora",
        subtitle: "Questa piattaforma è gestita grazie agli accorciatori e ai codici inviati dai nostri utenti.",
        reminder: "Ricorda che quando avrai accesso, potrai condividere il tuo codice per aggiungerlo alla piattaforma in modo che più persone possano usare Sora.",
        generateButton: "Genera Codice",
        generating: "Generazione...",
        generateAnother: "Genera Altro Codice",
        copied: "Copiato!",
        congratsTitle: "Congratulazioni!",
        congratsSubtitle: "Hai ricevuto un codice di accesso.",
        copyButton: "Copia Codice",
        providedBy: "Fornito da:",
        anonymous: "Anonimo",
        shareButton: "Condividi il mio codice",
        shareTitle: "Condividi Codice di Accesso",
        shareCodeLabel: "Codice a 6 cifre",
        shareNameLabel: "Tuo Nome (Opzionale)",
        closeButton: "Chiudi",
        sendButton: "Invia",
        sending: "Invio...",
        sentSuccess: "Codice inviato! Grazie.",
        shareCodeError: "Il codice deve essere di 6 cifre.",
        shareSendError: "Errore durante l'invio. Riprova.",
        backToGenerator: "Torna al Generatore",
        retryNotice: "Se non ha funzionato, riprova, poiché molti utenti stanno utilizzando il nostro strumento." // <-- NUEVA TRADUCCIÓN
    },
    ja: {
        name: "日本語",
        flag: "jp",
        title: "Sora コードジェネレーター",
        subtitle: "このプラットフォームは、短縮URLとユーザーから送信されたコードのおかげで維持されています。",
        reminder: "アクセスできたら、あなたのコードを共有してプラットフォームに追加し、より多くの人がSoraを使えるようにしてください。",
        generateButton: "コードを生成",
        generating: "生成中...",
        generateAnother: "別のコードを生成",
        copied: "コピー！",
        congratsTitle: "おめでとうございます！",
        congratsSubtitle: "アクセスコードを受け取りました。",
        copyButton: "コードをコピー",
        providedBy: "提供者:",
        anonymous: "匿名",
        shareButton: "コードを共有",
        shareTitle: "アクセスコードを共有",
        shareCodeLabel: "6桁のコード",
        shareNameLabel: "あなたの名前 (任意)",
        closeButton: "閉じる",
        sendButton: "送信",
        sending: "送信中...",
        sentSuccess: "コードが送信されました！",
        shareCodeError: "コードは6桁である必要があります。",
        shareSendError: "送信中にエラーが発生しました。もう一度お試しください。",
        backToGenerator: "ジェネレーターに戻る",
        retryNotice: "動作しなかった場合は、多くのユーザーがこのツールを使用しているため、もう一度お試しください。" // <-- NUEVA TRADUCCIÓN
    },
    zh: {
        name: "中文",
        flag: "cn",
        title: "Sora 代码生成器",
        subtitle: "这个平台是依靠缩短器和用户发送的代码来维护的。",
        reminder: "请记住,当您获得访问权限后,您可以分享您的代码以将其添加到平台,以便更多人可以使用Sora。",
        generateButton: "生成代码",
        generating: "生成中...",
        generateAnother: "生成另一个代码",
        copied: "已复制！",
        congratsTitle: "恭喜！",
        congratsSubtitle: "您已收到一个访问代码。",
        copyButton: "复制代码",
        providedBy: "由...提供:",
        anonymous: "匿名的",
        shareButton: "分享我的代码",
        shareTitle: "分享访问代码",
        shareCodeLabel: "6位代码",
        shareNameLabel: "您的名字 (可选)",
        closeButton: "关闭",
        sendButton: "发送",
        sending: "发送中...",
        sentSuccess: "代码已发送！谢谢。",
        shareCodeError: "代码必须是6位数。",
        shareSendError: "发送时出错。请再试一次。",
        backToGenerator: "返回生成器",
        retryNotice: "如果它不起作用,请重试,因为有很多用户在使用我们的工具。" // <-- NUEVA TRADUCCIÓN
    },
    hi: {
        name: "हिन्दी",
        flag: "in",
        title: "Sora कोड जेनरेटर",
        subtitle: "यह प्लेटफ़ॉर्म शॉर्टनर्स और हमारे उपयोगकर्ताओं द्वारा भेजे गए कोड के कारण बना हुआ है।",
        reminder: "याद रखें कि जब आपके पास पहुँच हो, तो आप अपना कोड साझा कर सकते हैं ताकि इसे प्लेटफ़ॉर्म में जोड़ा जा सके और अधिक लोग सोरा का उपयोग कर सकें।",
        generateButton: "कोड उत्पन्न करें",
        generating: "उत्पन्न हो रहा है...",
        generateAnother: "दूसरा कोड उत्पन्न करें",
        copied: "कॉपी किया गया!",
        congratsTitle: "बधाई हो!",
        congratsSubtitle: "आपको एक एक्सेस कोड प्राप्त हुआ है।",
        copyButton: "कोड कॉपी करें",
        providedBy: "द्वारा प्रदान किया गया:",
        anonymous: "गुमनाम",
        shareButton: "मेरा कोड साझा करें",
        shareTitle: "एक्सेस कोड साझा करें",
        shareCodeLabel: "6 अंकों का कोड",
        shareNameLabel: "आपका नाम (वैकल्पic)",
        closeButton: "बंद करें",
        sendButton: "भेजें",
        sending: "भेजा जा रहा है...",
        sentSuccess: "कोड भेजा गया! धन्यवाद।",
        shareCodeError: "कोड 6 अंकों का होना चाहिए。",
        shareSendError: "भेजने में त्रुटि। कृपया पुन: प्रयास करें।",
        backToGenerator: "जेनरेटर पर वापस जाएं",
        retryNotice: "यदि यह काम नहीं करता है, तो कृपया पुनः प्रयास करें, क्योंकि कई उपयोगकर्ता हमारे टूल का उपयोग कर रहे हैं।" // <-- NUEVA TRADUCCIÓN
    }
};


// --- FUNCIÓN REUTILIZABLE PARA COPIAR ---
function copyToClipboard(text, buttonElement, originalTextKey) {
    const tempTextArea = document.createElement('textarea');
    tempTextArea.value = text;
    document.body.appendChild(tempTextArea);
    tempTextArea.select();
    try {
        document.execCommand('copy');
        buttonElement.textContent = translations[currentLang].copied; // "¡Copiado!"
    } catch (err) {
        console.error('Error al copiar: ', err);
    }
    document.body.removeChild(tempTextArea);

    setTimeout(() => {
        buttonElement.disabled = false;
        // Restaura el texto original del botón desde la clave de idioma
        buttonElement.textContent = translations[currentLang][originalTextKey];
    }, 2000); // Mostrar "Copiado" por 2 segundos
}

function setLanguage(lang, translatableElements, langSelectorButton, langSelectorMenu) {
    currentLang = lang;
    const langData = translations[lang];

    // Traducir todos los elementos marcados
    translatableElements.forEach(el => {
        const key = el.getAttribute('data-lang-key');
        if (langData[key]) {
            // Manejo especial para el texto de "Aportado por"
            if (key === 'providedBy') {
                const providerNameEl = document.getElementById('provider-name');
                const providerName = providerNameEl.getAttribute('data-provider-name');
                const prefix = langData[key]; // "Aportado por:"
                
                if (providerName) {
                    providerNameEl.textContent = providerName;
                    el.firstChild.nodeValue = `${prefix} `; // Actualiza solo el texto "Aportado por: "
                } else {
                    providerNameEl.textContent = langData.anonymous; // "Anónimo"
                    el.firstChild.nodeValue = `${prefix} `;
                }
            } else {
                el.textContent = langData[key];
            }
        }
    });

    // Actualizar el botón principal del selector
    langSelectorButton.innerHTML = `
        <span class="flag-icon flag-icon-${langData.flag} mr-2"></span>
        <span>${langData.name}</span>
    `;

    // Actualizar clases activas en el menú
    document.querySelectorAll('.lang-item').forEach(item => {
        if (item.getAttribute('data-lang') === lang) {
            item.classList.add('active-lang');
        } else {
            item.classList.remove('active-lang');
        }
    });

    // Ocultar el menú
    langSelectorMenu.classList.add('hidden');
}

let currentLang = 'es';

/**
 * Función principal que se ejecuta después de que el DOM esté cargado.
 * Inicializa todas las funcionalidades de la página.
 */
function main() {
    // --- SELECCIÓN DE ELEMENTOS DEL DOM ---
    // Es crucial seleccionar los elementos DESPUÉS de que ui.js los haya renderizado.
    const translatableElements = document.querySelectorAll('[data-lang-key]');
    const langSelectorButton = document.getElementById('lang-selector-button');
    const langSelectorMenu = document.getElementById('lang-selector-menu');

    // --- LÓGICA DEL MENÚ DESPLEGABLE ---
    Object.keys(translations).forEach(lang => {
        const langData = translations[lang];
        const itemButton = document.createElement('button');
        itemButton.className = 'lang-item';
        itemButton.setAttribute('data-lang', lang);
        itemButton.innerHTML = `
            <span class="flag-icon flag-icon-${langData.flag} mr-3"></span>
            <span>${langData.name}</span>
        `;
        itemButton.addEventListener('click', (e) => {
            e.stopPropagation();
            setLanguage(lang, translatableElements, langSelectorButton, langSelectorMenu);
        });
        langSelectorMenu.appendChild(itemButton);
    });

    langSelectorButton.addEventListener('click', (e) => {
        e.stopPropagation();
        langSelectorMenu.classList.toggle('hidden');
    });

    window.addEventListener('click', () => {
        if (!langSelectorMenu.classList.contains('hidden')) {
            langSelectorMenu.classList.add('hidden');
        }
    });

    // --- LÓGICA DEL BOTÓN GENERADOR ---
    document.getElementById('generate-button').addEventListener('click', function() {
        const button = this;
        button.disabled = true;
        button.textContent = translations[currentLang].generating;

        setTimeout(() => {
            const randomLink = localLinks[Math.floor(Math.random() * localLinks.length)];
            window.location.href = randomLink; // Carga en la misma ventana
        }, 1500);
    });

    // --- LÓGICA DEL MODAL DE COMPARTIR ---
    const shareModal = document.getElementById('share-modal');
    const openModalButtons = document.querySelectorAll('.open-share-modal-trigger');
    const closeModalButton = document.getElementById('close-modal-button');
    const modalBackdrop = document.getElementById('modal-backdrop');
    const shareForm = document.getElementById('share-form');
    const submitShareButton = document.getElementById('submit-share-button');
    const shareStatus = document.getElementById('share-status');
    const shareCodeInputContainer = document.querySelector('.code-digit-inputs');
    const shareNameInput = document.getElementById('share-name-input');

    // --- CONFIGURACIÓN DEL BOT DE TELEGRAM ---
    const TELEGRAM_BOT_TOKEN = '7501592844:AAFR8K1wZEdie8g8F4FY3rVtKyM3EEZ8xg0'; // <-- ¡REEMPLAZA ESTO con el token de tu bot!
    const TELEGRAM_CHAT_ID = '-1003012512019';     // <-- ¡REEMPLAZA ESTO con tu Chat ID!
    const TELEGRAM_TOPIC_ID = '345';            // <-- ¡REEMPLAZA ESTO con el ID del topic (opcional)!

    function showShareModal() {
        shareModal.classList.remove('hidden');
    }

    function hideShareModal() {
        shareModal.classList.add('hidden');
        shareForm.reset();
        shareStatus.classList.add('hidden');
        shareStatus.textContent = '';
        submitShareButton.disabled = false;
        submitShareButton.querySelector('.submit-button-text').textContent = translations[currentLang].sendButton;
        submitShareButton.querySelector('svg').classList.add('hidden');
    }

    openModalButtons.forEach(button => button.addEventListener('click', showShareModal));
    closeModalButton.addEventListener('click', hideShareModal);
    modalBackdrop.addEventListener('click', hideShareModal);

    shareCodeInputContainer.addEventListener('input', (e) => {
        const target = e.target;
        const value = target.value.toUpperCase();
        target.value = value;
        if (value.length >= 1) {
            const next = target.nextElementSibling;
            if (next && next.tagName === "INPUT") {
                next.focus();
            }
        }
    });

    shareCodeInputContainer.addEventListener('keydown', (e) => {
        const target = e.target;
        if (e.key === 'Backspace' && target.value === '') {
            const prev = target.previousElementSibling;
            if (prev && prev.tagName === "INPUT") {
                prev.focus();
                prev.value = '';
            }
        }
    });

    shareCodeInputContainer.addEventListener('paste', (e) => {
        e.preventDefault();
        const pasteData = (e.clipboardData || window.clipboardData).getData('text').toUpperCase().substring(0, 6);
        const inputs = shareCodeInputContainer.querySelectorAll('input.modal-input-digit');
        pasteData.split('').forEach((char, index) => {
            if (inputs[index]) {
                inputs[index].value = char;
            }
        });
        const focusIndex = Math.min(pasteData.length, inputs.length) - 1;
        if (inputs[focusIndex]) {
            inputs[focusIndex].focus();
        }
    });

    shareForm.addEventListener('submit', function(e) {
        e.preventDefault();
        let code = Array.from(shareCodeInputContainer.querySelectorAll('input.modal-input-digit')).map(input => input.value).join('');

        if (code.length !== 6) {
            shareStatus.textContent = translations[currentLang].shareCodeError;
            shareStatus.classList.remove('hidden', 'text-green-400');
            shareStatus.classList.add('text-red-400');
            return;
        }

        const name = shareNameInput.value || translations[currentLang].anonymous;
        submitShareButton.disabled = true;
        submitShareButton.querySelector('.submit-button-text').textContent = translations[currentLang].sending;
        submitShareButton.querySelector('svg').classList.remove('hidden');
        shareStatus.classList.add('hidden');

        // --- LÓGICA DE ENVÍO A TELEGRAM ---
        const message = `Nuevo código de Sora compartido:\n\nCódigo: \`${code}\`\nNombre: ${name}`;
        const url = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`;

        const payload = {
            chat_id: TELEGRAM_CHAT_ID,
            text: message,
            parse_mode: 'Markdown'
        };

        // Añadir el ID del topic al payload si está definido y no es el valor por defecto
        if (TELEGRAM_TOPIC_ID && TELEGRAM_TOPIC_ID !== 'YOUR_TOPIC_ID') {
            payload.message_thread_id = TELEGRAM_TOPIC_ID;
        }

        fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(payload),
        })
        .then(response => response.json())
        .then(data => {
            if (data.ok) {
                console.log('Mensaje enviado a Telegram con éxito:', data);
                shareStatus.innerHTML = `<span class="text-2xl">🎉</span> ${translations[currentLang].sentSuccess} <span class="text-2xl">🎉</span>`;
                shareStatus.classList.remove('hidden', 'text-red-400');
                shareStatus.classList.add('text-green-400');

                // --- ¡LANZAR CONFETI! ---
                if (typeof confetti === 'function') {
                    confetti({
                        particleCount: 150,
                        spread: 90,
                        origin: { y: 0.6 }
                    });
                }

                setTimeout(hideShareModal, 2500); // Ocultar modal tras el éxito
            } else {
                throw new Error(data.description);
            }
        })
        .catch(error => {
            console.error('Error al enviar el mensaje a Telegram:', error);
            shareStatus.textContent = translations[currentLang].shareSendError;
            shareStatus.classList.remove('hidden', 'text-green-400');
            shareStatus.classList.add('text-red-400');
        })
        .finally(() => {
            // Reactivar el botón solo si hay un error, ya que el modal se cierra si tiene éxito
            if (!shareModal.classList.contains('hidden')) {
                submitShareButton.querySelector('svg').classList.add('hidden');
                submitShareButton.disabled = false;
                submitShareButton.querySelector('.submit-button-text').textContent = translations[currentLang].sendButton;
            }
        });
    });

    // --- LÓGICA DE CARGA DE PÁGINA (LEER URL PARAM) ---
    const urlParams = new URLSearchParams(window.location.search);
    const codeParam = urlParams.get('code');

    if (codeParam) {
        try {
            // 1. Decodificar el código MÚLTIPLES VECES
            let decodedString = codeParam;
            for (let i = 0; i < 5; i++) { // Intentar decodificar hasta 5 capas
                try {
                    let tempDecode = atob(decodedString);
                    if (tempDecode === decodedString) break; // Evitar bucle si atob falla silenciosamente
                    decodedString = tempDecode;
                } catch (e) {
                    // No es Base64, parar bucle
                    break; 
                }
            }
            
            // 2. Extraer partes: CODIGO-NOMBRE-ETC
            const parts = decodedString.split('-'); // E.g., ["UFJXTT", "SoraDev", "SORACODES"]
            const finalCode = parts[0] ? parts[0].substring(0, 6) : null;
            const providerName = parts[1] || null; // E.g., "SoraDev" o null

            // 3. Validar el formato (solo 6 caracteres)
            if (finalCode && finalCode.length === 6) {
                
                // 4. Ocultar vista de generador, mostrar vista de código
                document.getElementById('generator-view').classList.add('hidden');
                document.getElementById('code-view').classList.remove('hidden');
                
                // 5. Rellenar nombre del aportador
                const providerNameEl = document.getElementById('provider-name');
                if (providerName) {
                    providerNameEl.textContent = providerName;
                    providerNameEl.setAttribute('data-provider-name', providerName);
                } else {
                    providerNameEl.removeAttribute('data-provider-name');
                    // setLanguage() se encargará de poner "Anónimo"
                }

                // 6. Rellenar las "casillas"
                const codeChars = finalCode.split('');
                for (let i = 0; i < codeChars.length; i++) {
                    const input = document.getElementById(`code-final-${i + 1}`);
                    if (input) {
                        input.value = codeChars[i];
                    }
                }
                document.getElementById('full-code-storage').value = finalCode;
                
                // 7. Adjuntar listener al nuevo botón de copiar
                document.getElementById('copy-code-button').addEventListener('click', function() {
                    this.disabled = true;
                    copyToClipboard(finalCode, this, 'copyButton');
                });
                
                // --- NUEVO: 8. Adjuntar listener al botón "Volver al Generador" ---
                document.getElementById('back-to-generator-button').addEventListener('click', function() {
                    // Redirigir a la página principal sin parámetros de URL
                    window.location.href = window.location.pathname;
                });

            } else {
                console.warn('El código decodificado no tiene 6 caracteres.');
            }
        } catch (e) {
            console.error('Error al decodificar el código Base64:', e);
        }
    }

    // Iniciar el idioma (siempre se ejecuta, ya sea que haya código o no)
    const userLang = navigator.language.split('-')[0]; // "es-ES" -> "es"
    if (translations[userLang]) {
        currentLang = userLang; // Usar el idioma del navegador si existe
    }
    
    setLanguage(currentLang, translatableElements, langSelectorButton, langSelectorMenu);
}

// El evento DOMContentLoaded se dispara después de que el HTML es parseado,
// incluyendo el que fue inyectado por ui.js (gracias a 'defer').
window.addEventListener('DOMContentLoaded', main);