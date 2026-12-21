//스크립트 파일은 에이아이, WHATWG 활용해서 제작했습니다

const 로딩 = document.getElementById('로딩');
const 세로 = document.getElementById('세로');
const 가로 = document.getElementById('가로');
const 로딩사진 = 로딩.querySelectorAll('img');
const 세로사진 = document.querySelectorAll('#세로 > img');
const 가로사진 = document.querySelectorAll('#가로 > div > img');
const 가로배치 = document.querySelector('#가로 > div');
let 진행률 = 0;

window.onload = function () {
    window.scrollTo(0, 0);
    로딩사진[0].style.opacity = 1;

    setTimeout(function () {
        로딩사진[1].style.opacity = 1;
    }, 1000);

    setTimeout(function () {
        로딩사진[2].style.opacity = 1;
    }, 2000);

    setTimeout(function () {
        로딩사진[3].style.opacity = 1;
    }, 3000);

    setTimeout(function () {
        로딩.style.display = 'none';
        document.body.classList.add('ready');
        화면맞추기();
    }, 4000);
};

function 가로크기() {
    const 높이 = Math.max(1, window.innerHeight - 86);
    const 배율 = 높이 / 332 * 1.176;
    가로배치.style.transform = 'scale(' + 배율 + ')';
    가로배치.style.top = (높이 - 332 * 배율) / 2 + 'px';
    가로.style.width = 2048 * 배율 + 'px';
    가로.style.height = 높이 + 'px';
}

const 이동사진 = [0, 6, 12, 19];
const 세로버튼 = document.querySelectorAll('#세로 nav button');
const 가로버튼 = document.querySelectorAll('#가로 nav button');

for (let i = 0; i < 4; i += 1) {
    세로버튼[i].onclick = function () {
        세로사진[이동사진[i]].scrollIntoView({
            behavior: 'smooth',
            block: 'center',
            inline: 'nearest'
        });
    };

    가로버튼[i].onclick = function () {
        가로사진[이동사진[i]].scrollIntoView({
            behavior: 'smooth',
            block: 'nearest',
            inline: 'center'
        });
    };
}

window.addEventListener('wheel', function (event) {
    if (가로.offsetWidth && !event.ctrlKey && !event.target.closest('nav') && Math.abs(event.deltaY) > Math.abs(event.deltaX)) {
        event.preventDefault();
        window.scrollBy(event.deltaY, 0);
    }
}, { passive: false });

function 화면맞추기() {
    if (가로.offsetWidth) {
        가로크기();
        window.scrollTo(진행률 * (가로.offsetWidth - window.innerWidth), 0);
    } else if (세로.offsetWidth) {
        window.scrollTo(0, 진행률 * (세로.offsetHeight - window.innerHeight));
    }
}

window.addEventListener('scroll', function () {
    if (가로.offsetWidth) {
        진행률 = window.scrollX / Math.max(1, 가로.offsetWidth - window.innerWidth);
    } else {
        진행률 = window.scrollY / Math.max(1, 세로.offsetHeight - window.innerHeight);
    }
    진행률 = Math.max(0, Math.min(1, 진행률));
});

window.addEventListener('resize', 화면맞추기);
