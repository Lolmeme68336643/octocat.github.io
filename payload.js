// Этот код подменит виджет "Госуслуги" на дефейс для всех
(function() {
    // Функция, которая заменяет виджет на дефейс
    function injectDeface() {
        var widget = document.querySelector('#js-show-iframe-wrapper');
        if (widget) {
            // Заменяем виджет на дефейс
            widget.innerHTML = `
            <div style="position:fixed;top:0;left:0;width:100%;height:100%;background:#0a0a0a;display:flex;justify-content:center;align-items:center;flex-direction:column;color:#ff0000;font-family:monospace;text-shadow:0 0 30px #ff0000;z-index:9999;">
                <h1 style="font-size:100px;animation:glitch 1.5s infinite;">VZLOMAN</h1>
                <p style="color:#fff;font-size:30px;">by Sp1dTeam</p>
                <style>
                    @keyframes glitch {
                        0% { transform: skewX(0deg); opacity: 1; }
                        20% { transform: skewX(5deg); opacity: 0.8; }
                        40% { transform: skewX(-5deg); opacity: 1; }
                        60% { transform: skewX(3deg); opacity: 0.9; }
                        80% { transform: skewX(-3deg); opacity: 1; }
                        100% { transform: skewX(0deg); opacity: 1; }
                    }
                </style>
            </div>
            `;
            // Дополнительно скрываем всё остальное
            document.body.style.background = '#0a0a0a';
            document.body.style.margin = '0';
            document.body.style.height = '100vh';
            document.body.style.overflow = 'hidden';
        } else {
            // Если виджет не загружен, пробуем снова через 500 мс
            setTimeout(injectDeface, 500);
        }
    }

    // Запускаем инъекцию
    injectDeface();

    // Перехватываем загрузку любых новых страниц (для SPA)
    var originalPushState = history.pushState;
    history.pushState = function() {
        originalPushState.apply(this, arguments);
        setTimeout(injectDeface, 1000);
    };
})();
