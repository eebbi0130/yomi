//#header gnb 이동하기
$(function () {
    let headerH = $('#header').outerHeight();

    $('.gnb a').on('click', function (e) {
        e.preventDefault();

        let target = $(this).attr('href');
        let offsetTop = $(target).offset().top - headerH;

        $('html, body').animate({ scrollTop: offsetTop }, 600);
    });
});


//visual swiper
var swiper = new Swiper(".visualSwiper", {
    slidesPerView: 1, // 한 슬라이드에 보여줄 갯수
    spaceBetween: 0, // 슬라이드 사이 여백
    autoplay: {     //자동슬라이드 (false-비활성화)
        delay: 2500, // 시간 설정
        disableOnInteraction: false, // false-스와이프 후 자동 재생
    },
    loop: true, // 슬라이드 반복 여부
    pagination: {
        el: "#visual .swiper-pagination",
        clickable: true,  // 불렛 버튼 클릭 여부
    },
});

//review swiper
var swiper = new Swiper(".reviewSwiper", {
    slidesPerView: 5,
    spaceBetween: 26,
    centeredSlides: true,
    loop: true,
    autoplay: {
        delay: 0,
        disableOnInteraction: false,
    },
    speed: 5000,
});

//event tab
//".clearfix" 안에 있는 모든 <li> 안의 <a> 태그를 클릭했을 때 실행
$(".clearfix li a").click(function () {
    //클릭된 <a> 태그(=this)의 부모인 <li>(=parent)에 'see' 클래스 추가한다.
    $(this).parent().addClass('see')
        // 같은 레벨의 다른 형제<li>(=siblings)들은 'see' 클래스를 제거한다.
        .siblings().removeClass('see')

    setTimeout(() => {
        AOS.refresh();
    }, 300);
});


// snow ani
const container = document.getElementById('snowContainer');
const snowflakeCount = 150;

// 스타일 태그 생성
const styleElement = document.createElement('style');
document.head.appendChild(styleElement);
const styleSheet = styleElement.sheet;

function createSnowflake(index) {
    const snow = document.createElement('div');
    snow.className = 'snow';

    const startX = Math.random() * 100;
    const endX = startX + (Math.random() - 0.5) * 10;
    const midX = startX + (Math.random() - 0.5) * 5;
    const midPoint = 30 + Math.random() * 40;
    const size = 5 + Math.random() * 10;
    const scale = Math.random() * 0.98 + 0.01;
    const opacity = 0.5 + Math.random() * 0.5;
    const duration = 15 + Math.random() * 5;
    const delay = Math.random() * 30;

    snow.style.width = size + 'px';
    snow.style.height = size + 'px';
    snow.style.left = startX + '%';
    snow.style.top = '-10px';
    snow.style.opacity = opacity;
    snow.style.transform = `scale(${scale})`;

    const keyframeName = `fall-${index}`;
    const keyframes = `
        @keyframes ${keyframeName} {
            ${midPoint}% {
                transform: translate(${midX - startX}vw, ${midPoint}vh) scale(${scale});
            }
            100% {
                transform: translate(${endX - startX}vw, 100vh) scale(${scale});
            }
        }
    `;

    styleSheet.insertRule(keyframes, styleSheet.cssRules.length);

    snow.style.animation = `${keyframeName} ${duration}s -${delay}s linear infinite`;

    container.appendChild(snow);
}

// DOM이 로드된 후 실행
if (container) {
    for (let i = 0; i < snowflakeCount; i++) {
        createSnowflake(i);
    }
}

//aside top 버튼 
$(function () {
    //맨 위 부드럽게 이동
    $(".aside button").click(function () {
        $("html,body").animate({
            // 세로위치 0
            scrollTop: '0'
            //1초동안
        }, 1000);
    });

    //일정 구간부터 버튼 나타나게 하기
    $(".aside button").hide();
    // 스크롤하면,
    $(window).scroll(function () {
        // 100보다 크면 보이고, 100보다 작으면 사라진다.
        if ($(this).scrollTop() > 100) {
            $(".aside button").fadeIn()
        } else {
            $(".aside botton").fadeOut()
        }
    });
});
