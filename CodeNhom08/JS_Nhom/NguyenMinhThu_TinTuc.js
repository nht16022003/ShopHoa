      document.addEventListener('DOMContentLoaded', function () {
        let readNews = new Set(JSON.parse(localStorage.getItem('readNews')) || []);

        document.querySelectorAll('.news-card').forEach(card => {
            const id = card.dataset.id;
            if (readNews.has(id)) {
                card.classList.add('highlight');
            }
        });

        document.querySelectorAll('.news-link').forEach(link => {
            link.addEventListener('click', function () {
                const id = this.dataset.id;
                if (!readNews.has(id)) {
                    readNews.add(id);
                    localStorage.setItem('readNews', JSON.stringify(Array.from(readNews)));
                }
            });
        });
    });