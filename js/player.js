
const bgm = document.querySelector("#bgm");
const lpBtn = document.querySelector(".lp-btn");
const musicBtn = document.querySelector(".music-btn");
const musicIcon = document.querySelector(".music-icon");

// 음악 상태에 따라 디자인 변경
function updateMusicUI() {
    const isPlaying = !bgm.paused;

    lpBtn.classList.toggle("is-playing", isPlaying);

    musicIcon.src = isPlaying
        ? "images/music-on.png"
        : "images/music-off.png";

    musicBtn.setAttribute(
        "aria-label",
        isPlaying ? "음악 일시정지" : "음악 재생"
    );

    lpBtn.setAttribute(
        "aria-label",
        isPlaying ? "음악 일시정지" : "음악 재생"
    );
}

// 음악 재생 / 일시정지
function toggleMusic() {
    if (bgm.paused) {
        bgm.play().catch(function(error) {
            console.error("음악 재생 실패:", error);
        });
    } else {
        bgm.pause();
    }
}

// 두 버튼 모두 같은 기능 실행
lpBtn.addEventListener("click", toggleMusic);
musicBtn.addEventListener("click", toggleMusic);

// 음악 상태 변경 시 화면 업데이트
bgm.addEventListener("play", updateMusicUI);
bgm.addEventListener("pause", updateMusicUI);

updateMusicUI();
