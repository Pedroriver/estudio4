document.addEventListener('DOMContentLoaded', () => {
    // 1. Gestión del Modo Oscuro
    const themeToggle = document.getElementById('theme-toggle');
    const savedTheme = localStorage.getItem('studyTheme');
    
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
    }

    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        const isDark = document.body.classList.contains('dark-mode');
        localStorage.setItem('studyTheme', isDark ? 'dark' : 'light');
    });

    // 2. Menú móvil
    const menuToggle = document.getElementById('menu-toggle');
    const sidebar = document.getElementById('sidebar');

    menuToggle.addEventListener('click', () => {
        sidebar.classList.toggle('open');
    });

    // Cerrar menú al hacer clic en un enlace (en móvil)
    document.querySelectorAll('.nav-item').forEach(link => {
        link.addEventListener('click', () => {
            sidebar.classList.remove('open');
        });
    });

    // 3. Seguimiento de Progreso (LocalStorage)
    const checkboxes = document.querySelectorAll('.module-check');
    const progressFill = document.getElementById('progress-fill');
    const progressText = document.getElementById('progress-text');
    const resetBtn = document.getElementById('reset-progress');

    function updateProgress() {
        const total = checkboxes.length;
        let completed = 0;

        checkboxes.forEach(cb => {
            const modId = cb.dataset.module;
            if (cb.checked) {
                completed++;
                localStorage.setItem(modId, 'true');
            } else {
                localStorage.removeItem(modId);
            }
        });

        const percentage = Math.round((completed / total) * 100);
        progressFill.style.width = `${percentage}%`;
        progressText.textContent = `${percentage}%`;
    }

    // Cargar estado guardado al iniciar
    checkboxes.forEach(cb => {
        const modId = cb.dataset.module;
        if (localStorage.getItem(modId) === 'true') {
            cb.checked = true;
        }
        cb.addEventListener('change', updateProgress);
    });

    updateProgress();

    resetBtn.addEventListener('click', () => {
        checkboxes.forEach(cb => {
            cb.checked = false;
            localStorage.removeItem(cb.dataset.module);
        });
        updateProgress();
    });

    // 4. Lógica de Autoevaluación (Quiz)
    const quizButtons = document.querySelectorAll('.quiz-btn');
    const feedbackText = document.getElementById('quiz-feedback');

    quizButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Limpiar estados previos
            quizButtons.forEach(b => b.classList.remove('correct', 'incorrect'));

            const isCorrect = btn.dataset.correct === 'true';
            if (isCorrect) {
                btn.classList.add('correct');
                feedbackText.textContent = '✅ ¡Correcto! Has dominado este punto.';
                feedbackText.style.color = 'var(--success)';
            } else {
                btn.classList.add('incorrect');
                feedbackText.textContent = '❌ Incorrecto. Repasa el Módulo 1 e inténtalo de nuevo.';
                feedbackText.style.color = 'var(--error)';
            }
        });
    });
});