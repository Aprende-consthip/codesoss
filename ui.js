const bodyTemplate = `
    <!-- Selector de Idioma Desplegable -->
    <nav class="lang-selector">
        <button id="lang-selector-button" class="flex items-center">
            <!-- Contenido se carga por JS -->
        </button>
        <div id="lang-selector-menu" class="hidden">
            <!-- Menú se genera por JS -->
        </div>
    </nav>

    <!-- Contenedor del fondo animado (detrás del contenido) -->
    <div class="space-background">
        <div id="stars-bg"></div>
    </div>

    <!-- VISTA 1: GENERADOR (Por defecto) -->
    <main id="generator-view" class="relative z-10 text-center">
        <!-- Logo SVG -->
        <div class="mb-6">
            <svg xmlns:xlink="http://www.w3.org/1999/xlink" width="80" height="80" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" class="mx-auto h-20 w-20">
                <path d="M43.4175 -0.000488281C50.4387 -0.000488281 56.7957 2.84467 61.3979 7.44482C63.4989 6.88303 65.7068 6.58252 67.9849 6.58252C82.0316 6.58255 93.4185 17.9694 93.4185 32.0161C93.4184 34.294 93.1169 36.5013 92.5552 38.6021C97.1554 43.2043 100 49.5613 100 56.5825C100 68.3512 92.0064 78.2507 81.1528 81.1528C78.2507 92.0064 68.3512 100 56.5825 100C49.5598 100 43.2016 97.1542 38.5991 92.5522C36.4992 93.1134 34.2929 93.4145 32.0161 93.4146C17.9694 93.4146 6.58252 82.0277 6.58252 67.981C6.58253 65.7046 6.88286 63.4985 7.44385 61.3989C2.84423 56.7967 -0.000488281 50.4402 -0.000488281 43.4194C-0.000393283 31.651 7.99283 21.7504 18.8462 18.8481C21.7478 7.99388 31.6484 -0.000343176 43.4175 -0.000488281ZM42.9487 40.2603C41.1918 33.7038 35.3761 29.5653 29.9604 31.0161C24.5449 32.4675 21.5777 38.9595 23.3345 45.5161C23.363 45.6225 23.3933 45.7288 23.4243 45.8345L23.4204 45.8354L25.2163 52.5376C26.9734 59.094 32.7889 63.2328 38.2046 61.7817C43.6199 60.3303 46.5871 53.8381 44.8306 47.2817L43.0347 40.5796L43.0308 40.5806C43.0048 40.4736 42.9772 40.3666 42.9487 40.2603ZM72.8159 32.8921C71.0589 26.3359 65.2432 22.1973 59.8276 23.6479C54.4122 25.0993 51.4442 31.5915 53.2007 38.1479C53.2292 38.2543 53.2595 38.3616 53.2905 38.4673L53.2866 38.4683L55.0825 45.1694C56.8395 51.7256 62.6553 55.8651 68.0708 54.4146C73.4864 52.9633 76.4535 46.4701 74.6968 39.9136L72.9019 33.2124L72.8979 33.2134C72.872 33.1063 72.8444 32.9984 72.8159 32.8921ZM35.9956 45.7407C36.8416 45.5144 37.7121 46.017 37.939 46.8628C38.1654 47.7087 37.6627 48.5782 36.8169 48.8052C35.9708 49.0318 35.1005 48.5301 34.8735 47.6841C34.6471 46.8381 35.1497 45.9676 35.9956 45.7407ZM28.9487 35.8481C30.4321 38.1604 32.9448 39.6113 35.689 39.7397C33.3765 41.2231 31.9257 43.7367 31.7974 46.481C30.314 44.1685 27.8004 42.7167 25.0562 42.5884C27.3686 41.1051 28.8204 38.5924 28.9487 35.8481ZM65.8638 38.3667C66.7095 38.1405 67.579 38.6424 67.8062 39.4878C68.0328 40.3338 67.5309 41.2041 66.6851 41.4312C65.8389 41.6577 64.9685 41.1552 64.7417 40.3091C64.5156 39.4632 65.0181 38.5936 65.8638 38.3667ZM58.814 28.4731C60.2972 30.7857 62.8109 32.2363 65.5552 32.3647C63.2428 33.848 61.792 36.3618 61.6636 39.106C60.1802 36.7938 57.6665 35.3427 54.9224 35.2144C57.2349 33.731 58.6857 31.2176 58.814 28.4731Z" fill="url(#paint0_linear_1_881)"></path>
                <defs>
                    <linearGradient id="paint0_linear_1_881" x1="57.7481" y1="17.9369" x2="54.9829" y2="85.4047" gradientUnits="userSpaceOnUse">
                        <stop stop-color="white"></stop>
                        <stop offset="1" stop-color="#A7D8FF"></stop>
                    </linearGradient>
                </defs>
            </svg>
        </div>

        <h1 class="font-black text-3xl sm:text-5xl lg:text-6xl tracking-tighter glow-text mb-4" data-lang-key="title">
            Sora Codes Generator
        </h1>
        <p class="text-sm md:text-lg font-light max-w-lg mx-auto subtitle-text" data-lang-key="subtitle">
            Esta plataforma se mantiene gracias a los acortadores y a los códigos que nos envían nuestros usuarios.
        </p>
        <p class="text-xs md:text-base font-light max-w-lg mx-auto text-gray-400 mt-3 px-4" data-lang-key="reminder">
            Recuerda que cuando ya tengas acceso, puedes compartir tu código para agregarlo a la plataforma y que más personas puedan usar Sora.
        </p>

        <div class="mt-8">
            <button id="generate-button" class="space-button" data-lang-key="generateButton">
                Generar Código
            </button>
        </div>
    </main>

    <!-- VISTA 2: CÓDIGO RECIBIDO (Oculto por defecto) -->
    <main id="code-view" class="relative z-10 text-center hidden">
        
        <div class="logo-circle-container">
            <div class="logo-circle-bg"></div>
            <svg xmlns:xlink="http://www.w3.org/1999/xlink" width="80" height="80" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" class="logo-circle-svg">
                <path d="M43.4175 -0.000488281C50.4387 -0.000488281 56.7957 2.84467 61.3979 7.44482C63.4989 6.88303 65.7068 6.58252 67.9849 6.58252C82.0316 6.58255 93.4185 17.9694 93.4185 32.0161C93.4184 34.294 93.1169 36.5013 92.5552 38.6021C97.1554 43.2043 100 49.5613 100 56.5825C100 68.3512 92.0064 78.2507 81.1528 81.1528C78.2507 92.0064 68.3512 100 56.5825 100C49.5598 100 43.2016 97.1542 38.5991 92.5522C36.4992 93.1134 34.2929 93.4145 32.0161 93.4146C17.9694 93.4146 6.58252 82.0277 6.58252 67.981C6.58253 65.7046 6.88286 63.4985 7.44385 61.3989C2.84423 56.7967 -0.000488281 50.4402 -0.000488281 43.4194C-0.000393283 31.651 7.99283 21.7504 18.8462 18.8481C21.7478 7.99388 31.6484 -0.000343176 43.4175 -0.000488281ZM42.9487 40.2603C41.1918 33.7038 35.3761 29.5653 29.9604 31.0161C24.5449 32.4675 21.5777 38.9595 23.3345 45.5161C23.363 45.6225 23.3933 45.7288 23.4243 45.8345L23.4204 45.8354L25.2163 52.5376C26.9734 59.094 32.7889 63.2328 38.2046 61.7817C43.6199 60.3303 46.5871 53.8381 44.8306 47.2817L43.0347 40.5796L43.0308 40.5806C43.0048 40.4736 42.9772 40.3666 42.9487 40.2603ZM72.8159 32.8921C71.0589 26.3359 65.2432 22.1973 59.8276 23.6479C54.4122 25.0993 51.4442 31.5915 53.2007 38.1479C53.2292 38.2543 53.2595 38.3616 53.2905 38.4673L53.2866 38.4683L55.0825 45.1694C56.8395 51.7256 62.6553 55.8651 68.0708 54.4146C73.4864 52.9633 76.4535 46.4701 74.6968 39.9136L72.9019 33.2124L72.8979 33.2134C72.872 33.1063 72.8444 32.9984 72.8159 32.8921ZM35.9956 45.7407C36.8416 45.5144 37.7121 46.017 37.939 46.8628C38.1654 47.7087 37.6627 48.5782 36.8169 48.8052C35.9708 49.0318 35.1005 48.5301 34.8735 47.6841C34.6471 46.8381 35.1497 45.9676 35.9956 45.7407ZM28.9487 35.8481C30.4321 38.1604 32.9448 39.6113 35.689 39.7397C33.3765 41.2231 31.9257 43.7367 31.7974 46.481C30.314 44.1685 27.8004 42.7167 25.0562 42.5884C27.3686 41.1051 28.8204 38.5924 28.9487 35.8481ZM65.8638 38.3667C66.7095 38.1405 67.579 38.6424 67.8062 39.4878C68.0328 40.3338 67.5309 41.2041 66.6851 41.4312C65.8389 41.6577 64.9685 41.1552 64.7417 40.3091C64.5156 39.4632 65.0181 38.5936 65.8638 38.3667ZM58.814 28.4731C60.2972 30.7857 62.8109 32.2363 65.5552 32.3647C63.2428 33.848 61.792 36.3618 61.6636 39.106C60.1802 36.7938 57.6665 35.3427 54.9224 35.2144C57.2349 33.731 58.6857 31.2176 58.814 28.4731Z" fill="url(#paint0_linear_1_881_B)"></path>
                <defs>
                    <linearGradient id="paint0_linear_1_881_B" x1="57.7481" y1="17.9369" x2="54.9829" y2="85.4047" gradientUnits="userSpaceOnUse">
                        <stop stop-color="white"></stop>
                        <stop offset="1" stop-color="#A7D8FF"></stop>
                    </linearGradient>
                </defs>
            </svg>
        </div>

        <h1 class="font-black text-3xl sm:text-5xl lg:text-6xl tracking-tighter glow-text mb-4" data-lang-key="congratsTitle">
            ¡Felicidades!
        </h1>
        <p class="text-sm md:text-lg font-light max-w-lg mx-auto subtitle-text" data-lang-key="congratsSubtitle">
            Has obtenido un código de acceso.
        </p>
        
        <p class="provider-text" data-lang-key="providedBy">
            Aportado por: <span id="provider-name" data-provider-name="">Anónimo</span>
        </p>

        <div class="my-8 flex justify-center items-center space-x-2">
            <input type="text" id="code-final-1" readonly class="code-digit-box flex-shrink">
            <input type="text" id="code-final-2" readonly class="code-digit-box flex-shrink">
            <input type="text" id="code-final-3" readonly class="code-digit-box flex-shrink">
            <input type="text" id="code-final-4" readonly class="code-digit-box flex-shrink">
            <input type="text" id="code-final-5" readonly class="code-digit-box flex-shrink">
            <input type="text" id="code-final-6" readonly class="code-digit-box flex-shrink">
        </div>

        <input type="hidden" id="full-code-storage">

        <div class="mt-8">
            <button id="copy-code-button" class="space-button" data-lang-key="copyButton">
                Copiar Código
            </button>
        </div>

        <p class="text-xs md:text-base font-light max-w-lg mx-auto text-gray-400 mt-6 px-4" data-lang-key="reminder">
            Recuerda que cuando ya tengas acceso, puedes compartir tu código para agregarlo a la plataforma y que más personas puedan usar Sora.
        </p>

        <div class="mt-6">
            <button class="text-gray-400 hover:text-white text-sm underline transition-colors duration-200 open-share-modal-trigger" data-lang-key="shareButton">
                Compartir mi código
            </button>
        </div>

        <p class="text-xs md:text-base font-light max-w-lg mx-auto text-gray-400 mt-6 px-4" data-lang-key="retryNotice">
            Si no te funcionó, vuelve a intentarlo, ya que son varios usuarios usando nuestra herramienta.
        </p>

        <div class="mt-4">
            <button id="back-to-generator-button" class="text-gray-400 hover:text-white text-sm underline transition-colors duration-200" data-lang-key="backToGenerator">
                Volver al Generador
            </button>
        </div>
    </main>

    <!-- VISTA 3: MODAL PARA COMPARTIR CÓDIGO (Oculto por defecto) -->
    <div id="share-modal" class="fixed inset-0 z-50 flex items-center justify-center p-4 hidden">
        <!-- Fondo oscuro -->
        <div id="modal-backdrop" class="fixed inset-0 bg-black bg-opacity-70 backdrop-blur-sm"></div>
        
        <!-- Contenido del Modal -->
        <div class="relative z-10 bg-gray-900 border border-gray-700 rounded-lg shadow-xl p-6 w-full max-w-md">
            <h2 class="text-2xl font-bold text-white mb-5" data-lang-key="shareTitle">Compartir Código de Acceso</h2>
            <form id="share-form">
                <div class="mb-4">
                    <label for="share-code-input-1" class="block text-sm font-medium text-gray-300 mb-2" data-lang-key="shareCodeLabel">Código de 6 Dígitos</label>
                    <div class="flex justify-between space-x-1 sm:space-x-2 code-digit-inputs">
                        <input type="text" id="share-code-input-1" maxlength="1" class="code-digit-box modal-input-digit flex-shrink" required>
                        <input type="text" id="share-code-input-2" maxlength="1" class="code-digit-box modal-input-digit flex-shrink" required>
                        <input type="text" id="share-code-input-3" maxlength="1" class="code-digit-box modal-input-digit flex-shrink" required>
                        <input type="text" id="share-code-input-4" maxlength="1" class="code-digit-box modal-input-digit flex-shrink" required>
                        <input type="text" id="share-code-input-5" maxlength="1" class="code-digit-box modal-input-digit flex-shrink" required>
                        <input type="text" id="share-code-input-6" maxlength="1" class="code-digit-box modal-input-digit flex-shrink" required>
                    </div>
                </div>
                <div class="mb-6">
                    <label for="share-name-input" class="block text-sm font-medium text-gray-300 mb-2" data-lang-key="shareNameLabel">Tu Nombre (Opcional)</label>
                    <input type="text" id="share-name-input" placeholder="Anónimo" class="modal-input">
                </div>
                <div class="flex justify-end space-x-3">
                    <button type="button" id="close-modal-button" class="modal-close-button" data-lang-key="closeButton">Cerrar</button>
                    <button type="submit" id="submit-share-button" class="modal-submit-button flex items-center justify-center">
                        <svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-white hidden" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        <span class="submit-button-text" data-lang-key="sendButton">Enviar</span>
                    </button>
                </div>
            </form>
            <div id="share-status" class="mt-4 text-center hidden"></div>
        </div>
    </div>
`;

/**
 * Inyecta el contenido HTML principal en el body del documento.
 */
function renderUI() {
    document.body.innerHTML = bodyTemplate;
}

// Renderiza la UI tan pronto como el script se ejecuta.
// El atributo 'defer' en la etiqueta <script> asegura que el <body> ya existe.
renderUI();