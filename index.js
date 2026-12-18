const video = [
    {
        id: 6,
        title: 'Угадай Настоящего Музыканта! Взрослые Угадывают MADK1D (Сатир, Янчик, Эмир, Сабина, Кокошка, Карен)',
        prosmotr: '22',
        img: 'madkid.jpg',
    },
    {
        id: 4,
        title: 'Угадай Блогера! Взрослые Угадывают Мамикса! (Сатир, Эмир Кашоков, SQWOZ BAB, Кореш, ФрамеТамер и др)',
        prosmotr: '11',
        img: 'bloger.jpg',
    },
    {
        id: 2,
        title: 'Угадай Настоящего Экстрасенса! Взрослые Угадывают (Сатир, Хазяева, DK, Sqwoz Bab, Кокошка, Данон)',
        prosmotr: '14',
        img: 'extrasens.jpg',
    },
    {
        id: 5,
        title: 'Угадай Комика ! Взрослые Угадывают Сергея Орлова (Сатир, BigRussianBoss, Кукояка, Шакулин, SqwozBab)',
        prosmotr: '10',
        img: 'komik.jpg',
    },
    {
        id: 3,
        title: 'Угадай Долларового Миллионера! Взрослые угадывают Бустера (Сатир, Кореш, Ростик, Сквозьбаб, Кокошка)',
        prosmotr: '15',
        img: 'milioner.jpg',
    },
    {
        id: 2,
        title: 'Угадай Настоящего Рэпера, но Наоборот! Взрослые угадывают Toxi$ (Сатир, Хазяева, Кокошка, Дилблин)',
        prosmotr: '16',
        img: 'reper.jpg',
    },
]

const novi = document.getElementById('novi')
const popular = document.getElementById('popular')
const old = document.getElementById('old')
const cardList = document.getElementById('cardList')
const Btn = document.getElementById('Btn')
const ot = document.getElementById('ot')
const ott = document.getElementById('ott')
const inputSearch = document.getElementById('inputSearch')
const videoGrid = document.getElementById('videoGrid')
const videoName = document.getElementById('videoName')
const videoPoster = document.getElementById('videoPoster')
const category = document.getElementById('category')


function Videos(list) {
    videoGrid.innerHTML = '';

    list.forEach((item) => {
        const card = document.createElement('div');
        card.className = 'videogrid';

        const poster = document.createElement('img');
        poster.src = item.img;
        poster.alt = '';

        const info = document.createElement('div');
        info.className = 'videoinfo';

        const title = document.createElement('div');
        title.className = 'videotitle';
        title.textContent = item.title;

        const views = document.createElement('div');
        views.className = 'videoviews';
        views.textContent = item.prosmotr + ' млн просмотров';

        info.append(title, views);
        card.append(poster, info);
        videoGrid.append(card);
    });
}
function filterVideos() {
    const text = inputSearch.value.toLowerCase().trim();

    let min = 0;
    if (ot.value !== '') {
        min = Number(ot.value);
    }

    let max = 999999;
    if (ott.value !== '') {
        max = Number(ott.value);
    }

    const result = [];

    video.forEach((item) => {
        const numViews = Number(item.prosmotr);
        const hasText = item.title.toLowerCase().includes(text);
        const inRange = numViews >= min && numViews <= max;

        let mCategory = true;

        if (novi.checked) {
            mCategory = item.id >= 4;

        }
        if (old.checked) {
            mCategory = item.id <= 3;
        }
        if (popular.checked) {
            mCategory = numViews >= 15;
        }

        if (hasText && inRange && mCategory) {
            result.push(item);
        }
    });

    Videos(result);
}
novi.addEventListener('change', () => {
    if (novi.checked) {
        popular.checked = false;
        old.checked = false;
    }
    filterVideos();
});

popular.addEventListener('change', () => {
    if (popular.checked) {
        novi.checked = false;
        old.checked = false;
    }
    filterVideos();
});

old.addEventListener('change', () => {
    if (old.checked) {
        novi.checked = false;
        popular.checked = false;
    }
    filterVideos();
});

inputSearch.addEventListener('input', filterVideos);
ot.addEventListener('input', filterVideos);
ott.addEventListener('input', filterVideos);

Btn.addEventListener('click', () => {
    const name = videoName.value.trim();
    const poster = videoPoster.value.trim();
    const views = videoViews.value.trim();

    if (!name || !poster || !views) {
        return;
    }

    video.push({
        id: video.length + 1,
        title: name,
        prosmotr: views,
        img: poster,
    });

    videoName.value = '';
    videoPoster.value = '';
    videoViews.value = '';
    Videos(video);
});
Videos(video);
