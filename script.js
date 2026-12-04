function checkPassword() {

    // Our secret password
    let correctPassword = "6122024";

    // Get the password Omar entered
    let enteredPassword =
        document.getElementById("password-input").value;

    if (enteredPassword === correctPassword) {

        // Hide password screen
        document.getElementById("password-screen").style.display = "none";

        // Show welcome screen
        document.getElementById("welcome-screen").style.display = "block";

    } else {

        // Show error message
        document.getElementById("error-message").innerText =
            "Oops! Try again, my love ♡";

    }
}

function openStory() {
    document.getElementById("welcome-screen").style.display = "none";
    document.getElementById("story-screen").style.display = "block";
}




function openSection(sectionName) {

    if (sectionName === "games") {

        document.getElementById("story-screen").style.display = "none";
        document.getElementById("quiz-screen").style.display = "block";

        startQuiz();

        window.scrollTo(0, 0);

    } else if (sectionName === "timeline") {

        document.getElementById("story-screen").style.display = "none";
        document.getElementById("timeline-screen").style.display = "block";

        renderTimeline();

        window.scrollTo(0, 0);

    } else if (sectionName === "memories") {

        document.getElementById("story-screen").style.display = "none";
        document.getElementById("memories-screen").style.display = "block";

        window.scrollTo(0, 0);
    } else if (sectionName === "playlist") {

    document.getElementById("story-screen").style.display = "none";
    document.getElementById("playlist-screen").style.display = "block";

    window.scrollTo(0, 0);

} else if (sectionName === "letters") {

    document.getElementById("story-screen").style.display = "none";
    document.getElementById("letters-screen").style.display = "block";

    renderLetters();

    window.scrollTo(0, 0);

} else if (sectionName === "secret") {

    document.getElementById("story-screen").style.display = "none";
    document.getElementById("secret-surprise-screen").style.display = "block";

    window.scrollTo(0, 0);


} else {

    alert("Coming Soon ♡");

}

}




/* Our Playlist - Music Player */

const playlistSongs = [
    {
        title: "مش حبيبي بس",
        artist: "أنغام",
        file: "songs/song1.mp3"
    },
    {
        title: "حظي ضحكلي",
        artist: "إليسا",
        file: "songs/song2.mp3"
    },
    {
        title: "قصر بعيد",
        artist: "تامر عاشور",
        file: "songs/song3.mp3"
    },
    {
        title: "إنتي السبب",
        artist: "BigSam",
        file: "songs/song4.mp3"
    },
    {
        title: "يا صبية",
        artist: "BigSam",
        file: "songs/song5.mp3"
    },
    {
        title: "تباعًا تباعًا",
        artist: "شيرين",
        file: "songs/song6.mp3"
    },
    {
        title: "إيدك في إيدي",
        artist: "عمر جابر",
        file: "songs/song7.mp3"
    },
    {
        title: "نفضل نرقص",
        artist: "أنغام",
        file: "songs/song8.mp3"
    }
];

let currentSongIndex = -1;

function playSong(index) {
    const audio = document.getElementById("playlist-audio");
    const nowPlaying = document.getElementById("now-playing");
const featuredCard = document.getElementById("featured-song");
const featuredTitle = document.getElementById("featured-title");
const featuredArtist = document.getElementById("featured-artist");
const playlistContainer = document.querySelector(".playlist-container");
    if (!audio || !nowPlaying || !playlistSongs[index]) return;

    const song = playlistSongs[index];
if (featuredCard && featuredTitle && featuredArtist) {
    featuredCard.style.display = "flex";
    featuredTitle.textContent = song.title;
    featuredArtist.textContent = song.artist;
}

if (playlistContainer) {
    playlistContainer.classList.add("has-selected-song");
}
    if (currentSongIndex === index) {
        if (audio.paused) {
            audio.play().catch(() => {
                nowPlaying.textContent =
                    "Please check that the audio file exists ♡";
            });
        } else {
            audio.pause();
        }
        return;
    }

    currentSongIndex = index;
    audio.src = song.file;
    nowPlaying.textContent = song.title + " — " + song.artist;

    document.querySelectorAll(".song-number").forEach(record => {
        record.classList.remove("record-playing");
    });

    document.querySelectorAll(".song-play").forEach(icon => {
        icon.textContent = "▶";
    });

    const selectedRecord =
        document.querySelectorAll(".song-number")[index];

    const selectedIcon =
        document.getElementById("play-icon-" + index);

    if (selectedRecord) {
        selectedRecord.classList.add("record-playing");
    }

    if (selectedIcon) {
        selectedIcon.textContent = "Ⅱ";
    }

    audio.play().catch(() => {
        nowPlaying.textContent =
            "Add the audio file to the songs folder ♡";
    });
}

document.getElementById("playlist-audio")?.addEventListener("play", () => {
    const icon = document.getElementById("play-icon-" + currentSongIndex);
    if (icon) icon.textContent = "Ⅱ";
});

document.getElementById("playlist-audio")?.addEventListener("pause", () => {
    const icon = document.getElementById("play-icon-" + currentSongIndex);
    if (icon) icon.textContent = "▶";
});

document.getElementById("playlist-audio")?.addEventListener("ended", () => {
    const icon = document.getElementById("play-icon-" + currentSongIndex);
    if (icon) icon.textContent = "▶";
});




/* ==================================
   OUR LOVE QUIZ - 10 QUESTIONS
================================== */

const quizQuestions = [

    {
        question: "When did we first talk? ♡",

        options: [
            "December 12, 2024",
            "December 6, 2024",
            "June 12, 2024",
            "December 6, 2023"
        ],

        correct: [1]
    },

    {
        question: "Which trip holds a special place in our hearts? ♡",

        options: [
            "Our first trip to Alexandria",
            "Our first trip to Cairo",
            "Our first trip to the beach",
            "Our first shopping trip"
        ],

        correct: [1]
    },

    {
        question: "Where was our first date? ♡",

        options: [
            "Columbus",
            "High Risk Café",
            "A restaurant",
            "A cinema"
        ],

        correct: [1]
    },

    {
        question: "Who said 'I love you' first? ♡",

        options: [
            "You did!",
            "I did!",
            "We said it together",
            "Neither of us"
        ],

        correct: [0]
    },

    {
        question: "What's my favorite nickname for you? ♡",

        options: [
            "Omar",
            "Baby",
            "Mori",
            "My love"
        ],

        correct: [2]
    },

    {
        question: "Where do we love getting coffee together? ♡",

        options: [
            "At home",
            "Columbus",
            "A new café every day",
            "A restaurant"
        ],

        correct: [1]
    },

    {
        question: "Which song reminds you of us? ♡",

        options: [
            "Ya Sabeya",
            "Enty El Sabab",
            "Mesh Habibi",
            "A random love song"
        ],

        correct: [0, 1]
    },

    {
        question: "Which memory will always stay with us? ♡",

        options: [
            "Our first shopping trip",
            "Our first coffee",
            "The first time we saw each other after getting back together",
            "Our first movie"
        ],

        correct: [2]
    },

    {
        question: "What's our favorite place together? ♡",

        options: [
            "The cinema",
            "Columbus",
            "The mall",
            "The beach"
        ],

        correct: [1]
    },

    {
        question: "What are our favorite colors? ♡",

        options: [
            "Mine: Black & Red | Yours: Black & Baby Blue",
            "Mine: Pink & White | Yours: Blue & Grey",
            "Mine: Black & Baby Blue | Yours: Black & Red",
            "Mine: White & Blue | Yours: Black & White"
        ],

        correct: [2]
    }

];



/* ==================================
   LOVE QUIZ - GAME LOGIC
================================== */

let currentQuestion = 0;
let quizScore = 0;
let answered = false;

/* Start the game */

function startQuiz() {

    currentQuestion = 0;
    quizScore = 0;
    answered = false;

    document.querySelector(".quiz-container").innerHTML = `
        <div class="quiz-top-heart">♡</div>

        <h4>A LITTLE GAME FOR MORI</h4>

        <h1>How Well Do You Know Us? ♡</h1>

        <p class="quiz-intro">
            Ten little questions. One beautiful story.
        </p>

        <div class="quiz-progress">
            <span id="question-number"></span>
            <span id="quiz-hearts">♥ 0</span>
        </div>

        <div class="progress-bar">
            <div id="progress-fill"></div>
        </div>

        <h2 id="quiz-question"></h2>

        <div id="quiz-options"></div>

        <p id="quiz-feedback" aria-live="polite"></p>

        <button
            id="next-question"
            onclick="nextQuestion()"
            style="display: none;"
        >
            Next Question ♡
        </button>
    `;

    showQuestion();
}

/* Display each question */

function showQuestion() {

    answered = false;

    const question = quizQuestions[currentQuestion];

    document.getElementById("question-number").textContent =
        `Question ${currentQuestion + 1} of ${quizQuestions.length}`;

    document.getElementById("quiz-hearts").textContent =
        `♥ ${quizScore}`;

    document.getElementById("progress-fill").style.width =
        `${((currentQuestion + 1) / quizQuestions.length) * 100}%`;

    document.getElementById("quiz-question").textContent =
        question.question;

    document.getElementById("quiz-feedback").textContent = "";

    document.getElementById("next-question").style.display = "none";

    const optionsContainer = document.getElementById("quiz-options");

    optionsContainer.innerHTML = "";

    question.options.forEach((option, index) => {

        const button = document.createElement("button");

        button.textContent = option;
        button.className = "option-button";

        button.onclick = function () {
            checkAnswer(index);
        };

        optionsContainer.appendChild(button);
    });
}

/* Check the selected answer */

function checkAnswer(selectedIndex) {

    if (answered) return;

    answered = true;

    const question = quizQuestions[currentQuestion];

    const buttons = document.querySelectorAll(".option-button");

    const isCorrect = question.correct.includes(selectedIndex);

    buttons.forEach((button, index) => {

        button.disabled = true;

        if (question.correct.includes(index)) {
            button.classList.add("correct");
        }

        if (index === selectedIndex && !isCorrect) {
            button.classList.add("wrong");
        }
    });

    if (isCorrect) {

        quizScore++;

        document.getElementById("quiz-feedback").textContent =
            "That's my Mori! You earned a heart ♥";

    } else {

        document.getElementById("quiz-feedback").textContent =
            "Oops! My love for you is still 10/10 ♡";
    }

    document.getElementById("quiz-hearts").textContent =
        `♥ ${quizScore}`;

    const nextButton = document.getElementById("next-question");

    nextButton.style.display = "block";

    if (currentQuestion === quizQuestions.length - 1) {
        nextButton.textContent = "See Your Result ♡";
    } else {
        nextButton.textContent = "Next Question ♡";
    }
}

/* Go to the next question */

function nextQuestion() {

    currentQuestion++;

    if (currentQuestion < quizQuestions.length) {

        showQuestion();

    } else {

        showQuizResult();

    }
}

/* Show the final result */

function showQuizResult() {

    const perfectScore = quizScore === quizQuestions.length;

    const resultMessage = perfectScore
        ? "You remember every little piece of us. But my favorite part of our story will always be you. ♡"
        : "Maybe you missed a few answers, but you'll never miss a place in my heart. ♡";

    document.querySelector(".quiz-container").innerHTML = `
        <div class="quiz-result">

            <div class="quiz-result-heart">♥</div>

            <h4>OUR LITTLE LOVE QUIZ</h4>

            <h2>${quizScore} / ${quizQuestions.length} Hearts ♡</h2>

            <p>${resultMessage}</p>

            <p>
                From December 6, 2024,
                to every tomorrow waiting for us...
                I'd still choose you, Mori.
            </p>

            <button onclick="startQuiz()">
                Play Again ♡
            </button>

            <button
                class="result-back-button"
                onclick="backToStory()"
                style="margin-top: 12px;"
            >
                Back to Our World ♡
            </button>

        </div>
    `;
}



/* OUR LOVE COUNTER ♡ */

function updateLoveCounter() {
    const startDate = new Date(2024, 11, 6);
    const today = new Date();

    today.setHours(0, 0, 0, 0);

    const difference = today.getTime() - startDate.getTime();
    const daysTogether = Math.floor(
        difference / (1000 * 60 * 60 * 24)
    );

    const counter = document.getElementById("love-days");

    if (counter) {
        counter.textContent = daysTogether.toLocaleString("en-US");
    }
}

updateLoveCounter();
console.log("Love counter is working!");


// ==========================
// OUR TIMELINE
// ==========================

const timelineMemories = [
    {
        image: "images/صور/photo1.jpg",
        title: "Where Our Story Began",
        message: `دي كانت أول مرة أحس إن الحب حاجة حلوة أوي بكل تفاصيله. كنت مبسوطة أوي اليوم ده، ومكنتش بفكر في حاجة غير إني يا ترى عملت إيه حلو أوي كده عشان ربنا يعوضني بيك؟

كان أول عيد ميلاد ليا وإحنا سوا، وحقيقي هيفضل أكتر عيد ميلاد كنت فيه مرتاحة ومبسوطة، لمجرد إنك كنت موجود فيه. 🤍`
    },
    {
        image: "images/صور/photo2.jpg",
        title: "",
        message: `هنا كنت مبسوطة أوي إنك فضلت فاكر المكان ده، وفاكر إني كنت عايزة أروحه معاك، وفعلاً ودّيتني يومها.

الرسمة دي ليها معاني كتير أوي بالنسبالي، وعقبال ما تبقى صورة خطوبتنا وفرحنا يا حبيبي. 🤍`
    },
    {
        image: "images/صور/photo3.jpg",
        title: "",
        message: `دي أكتر صورة لما بشوفها بحس إني مطمّنة. سندتي على كتفك هتفضل دايمًا إحساس الأمان بالنسبالي.

ربنا يخليك ليا يا صاحبي وحبيبي وشريك عمري. 🤍`
    },
    {
        image: "images/صور/photo4.jpg",
        title: "",
        message: `كنت فخورة بيك أوي إني عيشت يوم زي ده معاك، وإن خلاص النونو بتاعي اتخرج! 🥹

دايمًا هتفضل كبير في نظري، وهفضل جنبك وفخورة بيك في كل خطوة هتاخدها في حياتك. 🤍`
    },
    {
        image: "images/صور/photo5.jpg",
        title: "",
        message: `ده كان أول إفطار لينا سوا في كليتك. بحب كل حاجة وأي حاجة بعملها معاك، مهما كانت بسيطة.

ومش هنسى إنك دايمًا بتيجي على نفسك في حاجات كتير، لمجرد إنك عارف إنها هتبسطني. وده عندي بالدنيا كلها. 🤍`
    },
    {
        image: "images/صور/photo6.jpg",
        title: "",
        message: `المكان المفضل بالنسبالي، عشان بروحه معاك. بحب أوي كل مرة بننزل نشرب منه قهوة، ونتمشى ونتكلم في أي حاجة وكل حاجة.

بحب هبلنا وتفاهتنا، ولما تفضل تحلّق عليّا عشان مقعش، ولما نقف نتفرج على أي حاجة جديدة أو حلوة بالنسبالنا.

يا رب دايمًا نفضل كده، ونفضل نحدد يوم ننزل فيه نتمشى ونعمل أي حاجة تبسطنا، المهم إننا سوا. 🤍`
    },
    {
        image: "images/صور/photo7.jpg",
        title: "",
        message: `بعشق اليوم ده بكل تفاصيله. شكرًا إنك كنت، ولسه، وهتفضل مصدر الأمان بالنسبالي، وإنك دايمًا بتحاول عشاني.

وجودك في حياتي من أحلى الحاجات اللي ربنا رزقني بيها. 🤍`
    },
    {
        image: "images/صور/photo8.jpg",
        title: "",
        message: `طبعًا مقدرش أنسى إننا كنا رايحين المول عشان نجيب مناديل برستيج 😂

أشكرك موت إنك بتشجعني على أي حاجة تافهة، المهم إننا مبسوطين سوا.

ومش هنسى، وقلتلك قبل كده، إني كل مرة بنروح فيها كنت بجد بحس إننا اتجوزنا ورايحين نجيب حاجات البيت. فعقبال ما تبقى حقيقة يا رب يا حبيبي. 🤍`
    },
    {
        image: "images/صور/photo9.jpg",
        title: "",
        message: `آه، كان فيه حاجات مش أحسن حاجة اليوم ده، بس في الآخر انبسطنا وقضينا يوم حلو سوا، وده عندي أهم من أي حاجة.

وخد بالك بقى، دي من صوري المفضلة لينا! 🤍`
    },
    {
        image: "images/صور/photo10.jpg",
        title: "And Our Story Goes On, Forever",
        message: `هتفضل دايمًا الأول، والأمان، والحب، وكل حاجة حلوة في حياتي.

شكرًا إنك دايمًا كنت، ولسه، بتحاول معايا في كل حاجة، حتى دراستي وشغلي بتفكرلي فيهم وبتشيل همّهم معايا.

بجد مهما عملت أو قلت، هيبقى قليل في حقك والله يا نور عيني.

ولسه حكايتنا مكملة للأبد، يا رب سوا. 🤍♾️`
    }
];

// ==========================
// DISPLAY OUR TIMELINE
// ==========================

function renderTimeline() {
    const track = document.getElementById("timeline-track");

    if (!track) return;

    track.innerHTML = "";

    timelineMemories.forEach((memory, index) => {
        const card = document.createElement("div");
        card.className = "timeline-item";

        const flipCard = document.createElement("button");
        flipCard.type = "button";
        flipCard.className = "timeline-card";
        flipCard.setAttribute(
            "aria-label",
            `اقلب الصورة رقم ${index + 1} لقراءة الرسالة`
        );

        const inner = document.createElement("span");
        inner.className = "timeline-card-inner";

        const front = document.createElement("span");
        front.className = "timeline-card-front";

        const photo = document.createElement("img");
        photo.src = memory.image;
        photo.alt = `Our memory ${index + 1}`;
        photo.loading = "lazy";

        front.appendChild(photo);

        const back = document.createElement("span");
        back.className = "timeline-card-back";
        back.dir = "rtl";
        back.textContent = memory.message;

        inner.appendChild(front);
        inner.appendChild(back);
        flipCard.appendChild(inner);

        flipCard.addEventListener("click", () => {
            flipCard.classList.toggle("flipped");
        });

        card.appendChild(flipCard);

        // Only the first and last photos have titles
        if (memory.title) {
            const title = document.createElement("p");
            title.className = "timeline-photo-title";
            title.textContent = memory.title;
            card.appendChild(title);
        }

        track.appendChild(card);
    });
}

renderTimeline();


/* ==========================================
   OUR LITTLE MEMORY BOX
========================================== */

// All memory files live inside the memories folder.
const memoryPhotos = [
    "photo_2026-10-20_17-23-35.jpg",
    "photo_2026-10-20_17-23-47.jpg",
    "photo_2026-10-20_17-24-19.jpg",
    "photo_2026-10-20_17-24-46.jpg",
    "photo_2026-10-20_17-25-00.jpg",
    "photo_2026-10-20_17-25-27.jpg",
    "photo_2026-10-20_17-25-33.jpg",
    "photo_2026-10-20_17-25-43.jpg",
    "photo_2026-10-20_17-25-56.jpg",
    "photo_2026-10-20_17-26-02.jpg",
    "photo_2026-10-20_17-26-17.jpg",
    "photo_2026-10-20_17-26-54.jpg",
    "photo_2026-10-20_17-26-58.jpg",
    "photo_2026-10-20_17-27-05.jpg",
    "photo_2026-10-20_17-27-10.jpg",
    "photo_2026-10-20_17-27-16.jpg",
    "photo_2026-10-20_17-27-24.jpg",
    "photo_2026-10-20_17-27-28.jpg",
    "photo_2026-10-20_17-27-42.jpg",
    "photo_2026-10-20_17-27-48.jpg",
    "photo_2026-10-20_17-27-56.jpg",
    "photo_2026-10-20_17-28-00.jpg",
    "photo_2026-10-20_17-28-22.jpg",
    "photo_2026-10-20_17-28-27.jpg",
    "photo_2026-10-20_17-28-33.jpg",
    "photo_2026-10-20_17-28-42.jpg",
    "photo_2026-10-20_17-28-47.jpg",
    "photo_2026-10-20_17-28-51.jpg",
    "photo_2026-10-20_17-29-02.jpg",
    "photo_2026-10-20_17-29-08.jpg",
    "photo_2026-10-20_17-29-12.jpg",
    "photo_2026-10-20_17-29-16.jpg",
    "photo_2026-10-20_17-29-21.jpg",
    "photo_2026-10-20_17-30-05.jpg",
    "photo_2026-10-20_17-30-12.jpg",
    "photo_2026-10-20_17-30-16.jpg",
    "photo_2026-10-20_17-30-22.jpg",
    "photo_2026-10-20_17-30-41.jpg",
    "WhatsApp Image 2026-10-12 at 3.32.22 AM.jpeg",
    "WhatsApp Image 2026-10-12 at 3.32.43 AM.jpeg",
    "WhatsApp Image 2026-10-12 at 3.32.44 AM.jpeg",
    "WhatsApp Image 2026-10-12 at 3.32.45 AM.jpeg"
];

const memoryVideos = [
    "video_2026-10-20.mp4",
    "video_2026-10-20_17-29-36.mp4",
    "WhatsApp Video 2026-10-12 at 3.32.55 AM.mp4",
    "WhatsApp Video 2026-10-12 at 3.34.17 AM.mp4",
    "WhatsApp Video 2026-10-12 at 3.34.23 AM.mp4"
];


const memoryCaptions = [
    "Every little moment with you means the world to me. ♡",
    "إنت من أحلى الحاجات اللي حصلتلي في حياتي. 🤍",
    "My favorite memories always have a little bit of you in them. ♡",
    "مش محتاجة يوم مميز، طول ما إنت معايا اليوم بيبقى مميز.",
    "If I could pause time, I'd choose a moment with you. ♡",
    "ضحكتك لوحدها كفاية تغيّر يومي كله. 🥹",
    "You make the simplest things feel magical. ♡",
    "أنا بحب تفاصيلنا الصغيرة أكتر ما تتخيل. 💙",
    "Home isn't always a place. Sometimes, it's a person. ♡",
    "معاك حتى السكوت ليه معنى، وليه راحة.",
    "My favorite notification will always be your name. 🤭",
    "إنت الشخص اللي بحب أحكيله كل حاجة، حتى أتفه حاجة. 😂",
    "Life is funnier when we're being silly together. ♡",
    "يا بخت أيامي بيك، ويا بخت قلبي إنه عرفك. 🤍",
    "I never knew ordinary days could become favorite memories. ♡",
    "كل خروجة معاك ليها حكاية بحب أفتكرها.",
    "عدي سنه على اليوم دا وحاليا هنكمل سنتين ويارب العمر كلو سوا♡",
    "اول مره نتقابل كان هنا كنت خايفه متوترهى مبسوطه بس كنت حاسه احساس حلو اوي.",
    "You make my heart feel safe in ways I can't explain. ♡",
    "حياتي مكنش ليها معنى غير لما تقابلنا. 🤍",
    "مهما كان يومي صعب، وجودك بيهوّن عليّا. 🤍",
    "You're my favorite person to do absolutely nothing with. ♡",
    "أنا وإنت، وشوية هزار، وذكريات ملهاش آخر. 😂",
    "One day, we'll look back at these pictures and smile at how far we've come. ♡",
    "نفسي أفضل أشوفك بتكبر وتنجح وتحقق كل اللي بتحلم بيه. 💙",
    "فخورة بيك أكتر ما الكلام يقدر يوصف. ♡",
    "I hope I'm there to celebrate every little and big win of yours. 🤍",
    "أنا مش بس عايزة أشاركك اللحظات الحلوة، أنا عايزة أكون جنبك في كل الظروف.",
    "My favorite love story is the one we're still writing. ♡",
    "لسه قدامنا أماكن كتير نروحها، وصور أكتر نتصورها، وذكريات أكتر نعيشها. 💗",
    "كل اللحظات الصغيرة دي هنكون بنحكيها لأطفالنا يومًا ما. 🥹",
    "عدى على صوره زي دي سنه ومش متخيل فرحتي انك لحد دلوقتي بتعملها وبتيجي بس علشان تسلم علي",
    "دايمًا هفضل شايفة إنك أحسن راجل وحبيب وصديق وشريك وأب. 🤍",
    "من دلوقتي وأنا بتخيل صورنا وإحنا بنحقق أحلامنا سوا. 🥹",
    "بحب الوقت دا وبحب كل لحظه بنعمل فيها حاجه مختلفه علشان علاقتنا تكون احسن",
    "دي من الحاجات اللي محتفظه بيها وكنا لسه في بداية علاقتنا وانا كنت قيلالك على المادليه دي وعلقت ساعتها الجمله في دماغك بس بجد كل مره بشوفك فيها بحبك اكتر واكتررر.",
    "دا كان اول شات بينا وحقيقي من اليوم دا يا بختي بوجودك ♡",
    "الصور دي مش عادية بالنسبالي، هي كل حاجة حلوة عيشتها. 💗",
    "Some memories make me smile before I even realize why. ♡",
    "كل صورة هنا هي حتة من حكايتنا اللي بحبها. 💙",
    "If I had to choose again, I'd still want to make these memories with you. ♡",
    "ولسه الحكاية مكملة يا حبيبي، ولسه أجمل أيامنا جاية. ♡",
    "أنا بحبك أوي يا موري موري. ❤️",
    "حقيقي إنت أكتر شخص قادر يغيّر مودي في ثواني. 😂💗",
    "حابة أقولك شكرًا على كل لحظة حلوة قضيناها سوا، شكرًا إنك مسمحتش لحاجة تبوظ علاقتنا، حقيقي شكرًا على وجودك. 🤍",
    "كل لحظة معاك هي حياة بالنسبالي، وحياة حلوة أوييي. 🥹❤️",
    "يومًا ما هنتفرج على كل ده سوا ونرجع نفتكر كل يوم حلو عدى وإحنا مع بعض. بحبك موري موري. 💙"
];


let memoryItems = [];
let memoryBoxOpened = false;

// Build a mixed list of photos and videos.

function prepareMemories() {
    memoryItems = [
        ...memoryPhotos.map((file, index) => ({
            type: "photo",
            src: "memories/photos/" + file,
            caption: memoryCaptions[index]
        })),
        ...memoryVideos.map((file, index) => ({
            type: "video",
            src: "memories/videos/" + file,
            caption: memoryCaptions[memoryPhotos.length + index]
        }))
    ];

    for (let i = memoryItems.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [memoryItems[i], memoryItems[j]] =
            [memoryItems[j], memoryItems[i]];
    }
}


// Open the box and reveal the gallery.
function openMemoryBox() {
    const boxButton = document.getElementById("memory-box-button");
    const content = document.getElementById("memory-box-content");

    if (!boxButton || !content) return;

    boxButton.classList.add("opened");
    boxButton.setAttribute("aria-expanded", "true");

    content.style.display = "block";

    if (!memoryBoxOpened) {
        prepareMemories();
        renderMemoryGallery();
        memoryBoxOpened = true;
    }

    setTimeout(() => {
        content.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }, 250);
}

// Display the mixed photo and video gallery.
function renderMemoryGallery() {
    const gallery = document.getElementById("memory-gallery");
    if (!gallery) return;

    gallery.innerHTML = "";

    memoryItems.forEach((memory, index) => {
        const card = document.createElement("button");
        card.type = "button";
        card.className = "memory-polaroid";
        card.style.setProperty(
            "--memory-delay",
            Math.min(index * 0.025, 0.5) + "s"
        );

        card.setAttribute(
            "aria-label",
            memory.type === "photo" ? "Open photo memory" : "Play video memory"
        );

        if (memory.type === "photo") {
            const img = document.createElement("img");
            img.src = memory.src;
            img.alt = "A memory together";
            img.loading = "lazy";
            img.addEventListener("error", () => {
                img.alt = "Photo could not be loaded";
                img.style.display = "none";
            });
            card.appendChild(img);
        } else {
            const thumb = document.createElement("span");
            thumb.className = "memory-video-thumb";

            const video = document.createElement("video");
            video.src = memory.src;
            video.preload = "metadata";
            video.muted = true;
            video.playsInline = true;

            const playIcon = document.createElement("span");
            playIcon.className = "memory-video-play";
            playIcon.textContent = "▶";

            thumb.appendChild(video);
            thumb.appendChild(playIcon);
            card.appendChild(thumb);
        }

        const label = document.createElement("span");
        label.className = "memory-polaroid-label";
        label.textContent = memory.type === "photo"
            ? "A little moment ♡"
            : "A little movie ♡";

        card.appendChild(label);
        card.addEventListener("click", () => openMemory(index));
        gallery.appendChild(card);
    });
}

// Open a selected memory in the large viewer.
function openMemory(index) {
    const memory = memoryItems[index];
    if (!memory) return;

    const viewer = document.getElementById("memory-viewer");
    const mediaContainer = document.getElementById("memory-viewer-media");
    const caption = document.getElementById("memory-viewer-caption");

    if (!viewer || !mediaContainer || !caption) return;

    // Stop and clear any previously opened video.
    mediaContainer.querySelectorAll("video").forEach((video) => {
        video.pause();
        video.removeAttribute("src");
        video.load();
    });

    mediaContainer.innerHTML = "";

    if (memory.type === "photo") {
        const img = document.createElement("img");
        img.src = memory.src;
        img.alt = "A special memory together";
        mediaContainer.appendChild(img);
    } else {
        const video = document.createElement("video");
        video.src = memory.src;
        video.controls = true;
        video.autoplay = true;
        video.playsInline = true;
        video.preload = "auto";
        mediaContainer.appendChild(video);
    }

    caption.textContent = memory.caption;
    viewer.style.display = "flex";
    document.body.style.overflow = "hidden";
}

// Choose a random photo or video.
function surpriseMemory() {
    if (!memoryBoxOpened) {
        openMemoryBox();
    }

    if (memoryItems.length === 0) return;

    const randomIndex = Math.floor(Math.random() * memoryItems.length);
    openMemory(randomIndex);
}

// Close the large viewer.
function closeMemory() {
    const viewer = document.getElementById("memory-viewer");
    const mediaContainer = document.getElementById("memory-viewer-media");

    if (mediaContainer) {
        mediaContainer.querySelectorAll("video").forEach((video) => {
            video.pause();
            video.removeAttribute("src");
            video.load();
        });
        mediaContainer.innerHTML = "";
    }

    if (viewer) viewer.style.display = "none";
    document.body.style.overflow = "";
}

// Close the viewer when clicking the dark background.
document.addEventListener("click", function (event) {
    const viewer = document.getElementById("memory-viewer");

    if (viewer && event.target === viewer) {
        closeMemory();
    }
});

// Close the viewer with the Escape key.
document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
        closeMemory();
    }
});


function closePlaylist() {
    const audio = document.getElementById("playlist-audio");

    if (audio) {
        audio.pause();
    }

    document.getElementById("playlist-screen").style.display = "none";
    document.getElementById("story-screen").style.display = "block";

    window.scrollTo(0, 0);
}


function backToStory() {
    const screenIds = [
        "quiz-screen",
        "timeline-screen",
        "memories-screen",
        "playlist-screen",
        "letters-screen",
        "secret-surprise-screen"
    ];

    screenIds.forEach(function(id) {
        const screen = document.getElementById(id);
        if (screen) {
            screen.style.display = "none";
        }
    });

    const storyScreen = document.getElementById("story-screen");
    if (storyScreen) {
        storyScreen.style.display = "block";
    }

    const audio = document.getElementById("playlist-audio");
    if (audio) {
        audio.pause();
    }

    const viewer = document.getElementById("memory-viewer");
    if (viewer) {
        viewer.style.display = "none";
    }

    const mediaContainer = document.getElementById("memory-viewer-media");
    if (mediaContainer) {
        mediaContainer.querySelectorAll("video").forEach(function(video) {
            video.pause();
            video.removeAttribute("src");
            video.load();
        });
        mediaContainer.innerHTML = "";
    }

    document.body.style.overflow = "";
    window.scrollTo(0, 0);
}
/* ========================================
   LOVE LETTERS — OUR LITTLE WORLD
   ======================================== */

const loveLetters = [
    {
        title: "My Favorite Person ♡",
        message: `أنا بجد محظوظة أوي بوجودك في حياتي وهفضل طول عمري أبصلك وأقولك أنا عملت إيه كويس في حياتي علشان ربنا يبعتلي حد زيك إيه الحلو اللي عملته علشان أستاهل كل الحب ده بحس إن لحد ما إنت جيت أنا كنت تايهة بجد إنت جيتلي وأنا عندي 17 سنة ومن وقتها حاجات كتير أوي جوايا اتغيرت بقيت أحب الحياة أكتر وأحب مجالي وأفكر في مستقبلي وفي الحاجات اللي نفسي أحققها بشغف أكبر بقيت أشوف حاجات كتير بشكل مختلف وبقيت متحمسة لحياتي وللأيام اللي لسه مستنياني عارف ساعات بفكر إزاي وجود شخص واحد ممكن يفرق في حياة شخص تاني بالشكل ده وإزاي إنت قدرت تخليني أحس بكل ده من غير ما تكون مدرك حجم تأثيرك عليا بجد مش عارفة حياتي كانت هتبقى عاملة إزاي من غيرك بس عارفة إنها كانت هتبقى ناقصة حاجة كبيرة أوي انت مش بس حبيبي يا موري انت من أجمل الحاجات اللي حصلتلي ومن النعم اللي كل ما بفكر فيها بحمد ربنا عليها من قلبي ربنا يخليك ليا يا روح الروح ويفضل وجودك في حياتي أجمل إجابة على كل مرة سألت فيها نفسي يا ترى أنا عملت إيه حلو علشان ربنا يرزقني بكل ده

بحبك اوي يا حبيبي ♡`
    },
    {
        title: "The Little Things ♡",
        message: `موري أنا بحب كل حاجة فيك بجد

بحب صوتك وضحكتك وكلامك وملامحك وهزارك وحتى كاريزمتك اللي بتخليك مميز وسط أي حد. بحب كل تفصيلة فيك، الحاجات الكبيرة قبل الصغيرة والحاجات اللي يمكن إنت نفسك مش واخد بالك إني بحبها في أوقات ببقى متنحالك كده وببصلك وأقول لنفسي هو مين ده وإزاي حلو كده وإزاي بيحبني أنا وإزاي كيوت وتحفة وشيك وجينتل أوي كده والله يا موري ساعات ببقى مش مستوعبة إن الشخص اللي قدامي ده هو نفسه حبيبي وإن كل التفاصيل الحلوة دي بقت جزء من يومي وحياتي بس من أكتر الحاجات اللي بحبها فيك بجد حنيتك انت حنين اوي ودي من أكتر الصفات اللي كان نفسي تكون موجودة في شريك حياتي كنت دايمًا أتمنى ألاقي حد أقدر أكون معاه على طبيعتي وأحس معاه إني مش محتاجة أبقى قوية طول الوقت وحد يفهمني ويطبطب عليا ويحتويني من غير ما أضطر أشرح كل حاجة ومبسوطة أوي إني عرفت أختار شريك حياة زيك وعارف إيه كمان انا واثقة إنك هتكون أحن أب في الدنيا وإن الحنية اللي بشوفها منك دلوقتي هتخلي بيتنا في يوم من الأيام مليان حب وأمان وضحك♡`
    },
    {
        title: "My Safe Place ♡",
        message: `حبيبي إحساس الأمان اللي بحسه معاك من الحاجات اللي مهما حاولت أوصفها مش هعرف أوصلها زي ما هي جوايا إنت مش مدرك أنا ببقى مرتاحة ومطمنة قد إيه طول ما إنت موجود بحس إن الدنيا مهما كانت صعبة ومهما كانت في حاجات كتير شاغلة بالي طول ما إنت جنبي فكل حاجة ممكن تتفهم وتتحل وإن مش لازم أشيل كل حاجة لوحدي وجودك لوحده بيفرق معايا صوتك وكلامك وحنانك وطريقتك وإنت بتهوّن عليا وحتى طبطبتك عليا وأنا زعلانة الحاجات دي عندي بالدنيا كلها يا حبيبي وسندتي على كتفك دي حقيقي من أكتر الحاجات اللي بتطمني بحس إني في مكاني وإن مفيش حاجة مطلوبة مني في اللحظة دي غير إني أكون معاك وأسيب نفسي ترتاح شوية من كل حاجة أنا بحب إنك بتخليني أحس إن الضعف مش عيب وإن عادي أتعب وأزعل وأعيط وإن فيه حد ممكن أروحله وأنا مش كويسة من غير ما أخاف من رد فعله نفسي أفضل طول عمري ألاقي فيك نفس الأمان ده ونفضل لبعض الحضن اللي بنجري عليه مهما الدنيا حصل فيها إيه ربنا يديمك أمان لقلبي وأفضل أنا كمان المكان اللي ترتاح فيه وتحس فيه إنك مش لوحدك أبدًا

بحبك يا أماني وراحة قلبي ♡`
    },
    {
        title: "If You Only Knew ♡",
        message: `موري موري نفسي تعرف إني واثقة فيك جدًا وفي كل حاجة بتعملها وفي قدرتك إنك توصل للحاجات اللي بتحلم بيها أنا بجد بتعلم منك كتير أوي من طريقة تفكيرك ومن دماغك ومن الطريقة اللي بتبص بيها للأمور وبتحاول تفهمها وتحلها وببقى مبهورة بيك حتى في أبسط الحاجات مش لازم تعمل حاجة كبيرة علشان أحس إني فخورة بيك إنت بالنسبالي شخص عنده حاجات كتير مميزة ويمكن إنت مش بتشوفها في نفسك بنفس الطريقة اللي أنا بشوفها بيها بس أنا شايفاها ومقدراها ومؤمنة بيك جدًا إنت حرفيًا باتمان بتاعي والله الشخص اللي بحس إنه يقدر يتصرف ويفكر ويحاول ويلاقي طريقة حتى لما الأمور تبقى صعبة وعايزاك تفتكر دايمًا إن فيه حد هنا بيؤمن بيك حتى في الأيام اللي إنت ممكن تشك فيها في نفسك وحد شايف تعبك ومجهودك وفخور بيك مش بس لما تنجح لكن كمان وإنت بتحاول وبتتعلم وبتبدأ من جديد أنا مش مستنية منك تبقى مثالي ولا إنك تنجح في كل حاجة من أول مرة أنا بس نفسي أشوفك بتعمل اللي بتحبه وبتحقق أحلامك وتفضل مبسوط وفخور بنفسك وهفضل دايمًا أشجعك وأفكرك إنت مين وقد إيه إنت قادر تعمل حاجات حلوة

فخورة بيك يا باتمان بتاعي ومؤمنة بيك أكتر ما تتخيل ♡`
    },
    {
        title: "I Choose You ♡",
        message: `عارف يا موري أنا ليه بختارك كل يوم

علشان أنا عارفاك وعارفة إنك من أكتر الناس اللي ممكن أستند عليها في حياتي عارفة إنك أكبر داعم ليا، وإنك من الناس اللي لو احتجت منهم حاجة هيحاولوا يعملوا كل اللي يقدروا عليه علشاني.

وبختارك علشان عارفة إني مش محتاجة أبقى خايفة من إنك تقلب عليا أو تبقى ضدي لمجرد إننا اختلفنا نفسي نفضل دايمًا فاكرين إننا في نفس الفريق وإن حتى لو زعلنا من بعض إحنا مش أعداء إحنا اتنين بيحبوا بعض وعايزين علاقتهم تنجح

أنا بحب إحساسي وأنا معاك وبحب إني أقدر أشاركك اللي جوايا وأحكيلك عن أحلامي ومخاوفي وأبقى عارفة إنك هتسمعني وتحاول تفهمني

وبختارك علشان مش بس شايفاك حبيبي أنا شايفاك شريكي الشخص اللي نفسي أكبر معاه وأتعلم معاه وننجح سوا ونبقى أحسن نسخة من نفسنا وإحنا جنب بعض

وهفضل طول عمري شايفاك أحسن واحد في الدنيا في عيني مش علشان إنت مفيكش عيوب لكن علشان بحبك إنت وبحب اللي بينا وبختار إننا نفضل نحاول علشان بعض

كل يوم هختارك يا حبيبي وهفضل أتمنى إنك تختارني إنت كمان ونفضل نبني حاجة حلوة تستاهلنا إحنا الاتنين

أنا وإنت في نفس الفريق دايمًا ♡`
    },
    {
        title: "My Biggest Wish ♡",
        message: `أمنيتي ليك وليا يا موري بس هي من أكتر الحاجات اللي بتمناها من قلبي إنها تفضل معانا طول العمر نفسي نفضل كويسين مع بعض ونفضل شايفين بعض بنفس الحب والحنية ومهما الأيام عدّت ومهما حياتنا اتغيرت مننساش إحنا بدأنا إزاي وإيه اللي خلانا نحب بعض ونتمسك ببعض نفسي نفضل دايمًا أول حضن لبعض الشخص اللي أول ما نتعب من الدنيا نفكر نروحله واللي أول ما يحصل معانا حاجة حلوة نحب نحكيله عنها نفسي لما نكبر ونبقى مشغولين في شغلنا ومسؤولياتنا وحياتنا نفضل نلاقي وقت لبعض ونسأل على بعض ونهتم بالتفاصيل الصغيرة اللي خلتنا نقرب من بعض في البداية ونفسي مهما حصل بينا ومهما اختلفنا أو زعلنا من بعض نفضل عايزين نحل ونفهم بعض ونرجع نطمن قلوب بعض منسيبش الزعل يكبر بينا ولا نخلي أي حاجة أهم من إننا نحافظ على علاقتنا واحترامنا لبعض أنا عارفة إن الحياة مش هتفضل سهلة طول الوقت وإن أكيد هييجي علينا أيام صعبة بس أمنيتي إننا نعدّيها سوا ونفتكر دايمًا إننا بنحب بعض وإننا اخترنا نكون شركاء في الحياة دي

ربنا يحفظ اللي بينا ويديم علينا حبنا ويخلينا لبعض في كل مراحل عمرنا

نفسي أفضل أنا وإنت مهما الأيام اتغيرت ♡`
    },
    {
        title: "Thank You, My Love ♡",
        message: `مش عارفة ابدأ منين يا موري بس أنا ممتنة جدًا لوجودك في حياتي ولكل حاجة بتعملها علشاني وعلشان علاقتنا وعلشان مستقبلنا سوا شكرًا على حبك واهتمامك ووجودك جنبي وعلى كل مرة طمنتني فيها وكل مرة حسستني إن الأمور كويسة وإننا هنقدر نعدّي أي حاجة سوا شكرًا إنك بتفكر فيا وفي مستقبلنا وإنك بتحاول دايمًا تعمل اللي تقدر عليه علشاننا وشكرًا على الحاجات اللي يمكن بتشوفها بسيطة بس عندي معناها كبير أوي زي إن عمري ما أقولك مثلًا انت فاضي إلا وألاقيك بترن عليا وتقولي ولو مش فاضي أفضالك الجملة دي لوحدها بتخليني أحس إني مهمة عندك وإنك عايز تلاقي ليا وقت حتى وسط انشغالك وحتى لو أنا زهقانة شوية أو يومي مش أحسن حاجة ألاقيك بتحاول تغيّرلي جوي وتخرجني من اللي أنا فيه وتخليني أضحك وأفصل عن أي حاجة مضايقاني انا مقدرة كل ده يا حبيبي ومقدرة إنك بتختار تدي من وقتك ومجهودك واهتمامك لينا عارفة إن وراك مسؤوليات وحاجات كتير بتفكر فيها وده بيخليني أحب كل مرة بتحاول فيها تكون موجود عشاني أكتر مهما شكرتك مش هحس إني وفيتك حقك بس أتمنى أقدر أردلك جزء من كل الحب ده وأخليك تحس إنك محبوب ومتقدّر ومسنود زي ما إنت بتخليني أحس.

شكرًا إنك إنت وشكرًا إنك حبيبي`
    },
    {
        title: "Just Because ♡",
        message: `انا مش محتاجة مناسبة معينة علشان أقولك إني بحبك بس حبيت أسيبلك الجواب ده علشان تفتحه وتفتكر قد إيه إنت غالي عندي انت شخص جميل أوي وتستاهل كل حاجة حلوة في الدنيا وهفضل طول عمري أحمد ربنا على وجودك في حياتي لأنك بجد بقيت أماني وحبي وحياتي وشريكي وونسي في الدنيا نفسي ربنا يطول في عمري وأفضل جنبك وأقدر أديك ولو واحد في المية من الحب والاهتمام والراحة اللي إنت بتحسسني بيهم حبي ليك كبير أوي يا حبيبي ومش محتاج سبب معين كل يوم علشان يفضل موجود أنا بحبك علشان انت انت وبحب اللي بنبنيه سوا وبحب إحساسي وأنا معاك انت بالنسبالي حبيبي وشريكي وصاحبي وأقرب حد لقلبي وفي أوقات كتير بتبقى النونو بتاعي اللي بخاف عليه وأحب أطمن إنه كويس ومبسوط ومع إنك كبير كفاية وبتعرف تتصرف في حياتك أنا برضه بخاف عليك جدًا وبخاف على مشاعرك وبيفرق معايا زعلك وحزنك ولو بإيدي أشيل عنك كل حاجة تضايقك والله كنت أتمنى أقدر أعمل كده

بس أوعدك إني هحاول دايمًا أكون جنبك وأسمعك وأطبطب عليك وأفكرك إنك مش لازم تبقى قوي طول الوقت وإن ليك عندي مساحة تكون فيها على طبيعتك وتتكلم عن كل اللي جواك

ربنا يديمك في حياتي يا أكبر وأغلى نعمة فيها ويخلينا دايمًا سبب راحة وفرحة لبعض♡`
    },
    {
        title: "Our Little Future ♡",
        message: `عارف يا موري إيه من أكبر أحلامي؟

إني أشوفك دايمًا ناجح ومبسوط ومحقق كل اللي نفسك فيه وشايف تعبك بيجيب نتيجة وفخور بنفسك وبكل خطوة أخدتها علشان توصل للمكان اللي بتحلم بيه انا نفسي أشوفك بتكبر في مجالك وبتتعلم وبتحقق حاجات كنت بتتمناها ونفسي أكون موجودة في كل لحظة نجاح ليك أفرحلك وأحتفل بيك وأفكرك قد إيه إنت تعبت علشان توصل وحلمي الأكبر إننا ننجح سوا ونفضل أكبر مصدر دعم لبعض كل واحد فينا يبقى عنده أحلامه وطموحاته وفي نفس الوقت يلاقي التاني بيشجعه وبيساعده وبيفرح لنجاحه من قلبه وبحلم بمستقبلنا سوا ببيت يجمعنا مليان حب وراحة وضحك وتفاصيل صغيرة تبقى بتاعتنا إحنا بحلم بأيام نصحى فيها جنب بعض وأيام عادية نرجع فيها من شغلنا ونحكي لبعض عن يومنا وليالي نقعد فيها نتكلم ونضحك على حاجات محدش غيرنا هيفهمها وبحلم بأطفالنا في يوم من الأيام إن شاء الله وهما بيكبروا في بيت مطمنين فيه وعارفين إن بابا وماما بيحبوا بعض وبيحترموا بعض وبيختاروا بعض كل يوم نفسي يكبروا وسط الحنية والأمان ويشوفوا فيك الأب الجميل الحنين اللي انا دايما شيفاه مجرد ما بتخيل الحاجات دي معاك بحس بسعادة كبيرة أوي وببقى نفسي الأيام تجري ونعيش كل ده وفي نفس الوقت نفسي أعيش كل خطوة معاك على مهل ونستمتع برحلتنا

يا رب أشوفك محقق كل أحلامك وأكون جنبك وإنت بتوصلها ونبص في يوم على كل اللي بنيناه سوا ونقول الحمد لله تعبنا وحاولنا ووصلنا♡`
    },
    {
        title: "What I See in You ♡",
        message: `لو سألتني أنا شايفاك إزاي مش عارفة إذا كنت هعرف أشرحلك كل حاجة جوايا ولا لا بس هحاول

أنا شايفاك حبيبي وروحي وعيوني وشايفة فيك حاجات كتير أوي كنت بتمنى ألاقيها في شريك حياتي شايفاك شخص كويس بجد ابن حنين وقلبه جميل وقوي وعارف هو عايز إيه وبيحاول يوصل للي عايزو شايفاك شخص عنده طموح وعنده قدرة إنه يتعلم ويتطور ويعمل حاجات كبيرة وواثقة إن مفيش حاجة هتوقفك عن أحلامك طول ما إنت متمسك بيها وبتحاول علشانها وشايفة فيك الحنية اللي بحبها والجدعنة اللي بطمنلها والشخص اللي بيحب الخير لغيره وبيحاول يكون كويس مع الناس اللي حواليه حتى كصاحب إنت شخص جميل أوي في حياتي وحياة أي حد انا مش بقولك الكلام ده علشان أجاملك انا بقولك علشان نفسي تشوف نفسك بعيني ولو مرة وتفهم أنا قد إيه شايفاك شخص مميز انت مش محتاج تثبتلي كل يوم إنك تستاهل الحب ولا لازم تنجح في كل حاجة علشان أبقى فخورة بيك أنا بحبك وبشوف الحلو اللي فيك وبشوف كمان إنك إنسان طبيعي من حقه يتعب ويغلط ويتعلم.

يا بختي بيك بجد ويا بختي إني عرفت الشخص ده واخترته شريك ليا

ربنا يوفقك ويفرح قلبك وأفضل طول عمري أشوفك بتوصل للحاجات اللي تستاهلها♡`
    },
    {
        title: "In Every Lifetime ♡",
        message: `لو اتعاد العمر تاني هختارك يا موري وهختارك تاني وتالت مهما اختلفت الظروف ومهماا تغيرت الأيام انت أصلًا مفيش زيك والله وكل حاجة اتمنيتها في شريك حياتي لقيتها كلها فيك وحاجات تانية اكتشفتها معاك وخلتني أحبك أكتر هختار كل لحظة حلوة عشناها سوا كل ضحكة وكل خروجة وكل مرة قعدنا نحكي فيها وننسى الوقت وكل تفصيلة صغيرة بقت ذكرى حلوة في قلبي وهختار حتى اللحظات الصعبة مش علشان الزعل كان حلو لكن علشان كل حاجة عدّينا بيها علمتنا نفهم بعض أكتر ونعرف قيمة بعض ونتعلم إزاي نتمسك بعلاقتنا بطريقة أحسن انا عارفة إن مفيش علاقة بتبقى مثالية وإننا لسه هنتعلم حاجات كتير عن بعض ولسه هنكبر ونتغير وهنمر بأيام مختلفة بس نفسي في كل مرحلة نفضل بنختار إننا نفهم بعض ونسمع بعض ونحافظ على الحب والاحترام اللي بينا بحب إن قصتنا مش مجرد لحظات حلوة بنحكيها لكنها كمان كل مرة بنحاول فيها وكل مرة بنقرر إن اللي بينا يستاهل إننا نهتم بيه ونحافظ عليه ولو رجع بيا الزمن لأول مرة عرفتك فيها هختار إني أتعرف عليك من جديد وأكتشفك من الأول وأعيش كل اللحظات اللي خلتنا وصلنا لهنا بحبك يا موري مورييي وبحب حكايتنا وبحب إننا لسه قدامنا ذكريات كتير أوي لسه هنعملها سوا

ولو العمر اتعاد قلبي هيتمنى يلاقيك تاني ♡`
    },
    {
        title: "Always, My Love ♡",
        message: `حبيبي وروح روحي

عايزة أقولك حاجة يمكن إنت عارفها بس نفسي أفضل أفكرك بيها دايمًا انت من أكتر الناس اللي بتفكر فيا وفي مستقبلي وبتدعمني وبتشجعني إني أعمل الحاجات اللي بحبها واللي نفسي أوصل لها وجودك في حياتي فرق معايا بطرق كتير ومن أكبرها إنك خلتني أتشجع وأفكر في حاجات وأبدأ أعملها فعلًا وواحدة من الحاجات دي هي الويب سايت ده انا بعملهولك بكل حب وشغف وبحاول أحط فيه جزء من اللي جوايا ومن ذكرياتنا ومن الحاجات اللي بحبها فيك وفي علاقتنا كل تفصيلة فيه بالنسبالي ليها معنى وكل صفحة بعملها وأنا بفكر في اللحظة اللي هتفتحها فيها وتشوفها انت تستاهل كل كلمة حلوة فيه وتستاهل كل الحب اللي بحاول أوصلهولك بالطريقة دي ويمكن الويب سايت مش هيقدر يحكي كل اللي جوايا بس أتمنى إنه يخليك تحس ولو بجزء صغير من قد إيه إنت غالي عندي انا مبسوطة أوي إننا وصلنا لليوم ده وإننا كملنا سنتين سوا سنتين من أجمل السنين اللي عدّوا عليا سنتين اتعرفت فيهم عليك أكتر وعشت معاك لحظات هفضل فكراها واتعلمت فيهم عن نفسي وعن الحب وعن معنى إن يبقى عندك حد قريب من قلبك بالشكل ده

يا بختي بيك يا عمر يا بختي إنك صاحبي وحبيبي وشريك عمري وإن عندي حد أقدر أشاركه أحلامي وأحكيله عن يومي وأفكر معاه في بكرة ربنا يخلينا لبعض ويديم حبنا ويباركلنا في اللي بنبنيه سوا ويخلينا نشوف أحلامنا بتتحقق واحدة واحدة يا رب العمر كله نكون سوا ونحتفل بسنين كتير جاية ونبص ورا ونفتكر إن كل ده بدأ من حكاية صغيرة كبرت وبقت جزء كبير من حياتنا شكرًا إنك بتدعمني وشكرًا إنك بتؤمن بيا وشكرًا إنك بتخليني أتحمس لحاجات نفسي أعملها وشكرًا إنك انت موري اللي بحبه وصاحبي اللي بثق فيه وحبيبي اللي نفسي أكمل معاه العمر

كل سنة وإنت حبيبي وكل سنة وإحنا أقرب لبعض وكل سنة بنبني حكاية أجمل من اللي قبلها

بحبك أوي يا موري وربنا يخليك ليا ويديمك نعمة في حياتي

Happy 2 Years, My Love.

ولسه حكايتنا مكملة... ♡`
    }
];

let lettersRendered = false;
const readLetters = new Set();

function renderLetters() {
    const grid = document.getElementById("letters-grid");

    if (!grid) return;

    if (lettersRendered) return;

    grid.innerHTML = "";

    loveLetters.forEach(function(letter, index) {
        const button = document.createElement("button");

        button.type = "button";
        button.className = "letter-envelope";
        button.setAttribute(
            "aria-label",
            "افتح الجواب: " + letter.title
        );

        button.innerHTML = `
            <div class="envelope-scene">
                <div class="envelope-body"></div>
                <div class="envelope-paper">A little piece of my heart ♡</div>
                <div class="envelope-flap"></div>
                <div class="envelope-front"></div>
                <div class="envelope-seal">♡</div>
            </div>
            <span class="letter-title"></span>
            <span class="letter-hint">Open my letter ♡</span>
        `;

        button.querySelector(".letter-title").textContent =
            letter.title;

        button.addEventListener("click", function() {
            openLoveLetter(index, button);
        });

        grid.appendChild(button);
    });

    lettersRendered = true;
}

function openLoveLetter(index, envelope) {
    if (!loveLetters[index]) return;

    envelope.classList.add("is-open");

    setTimeout(function() {
        showLoveLetter(index, envelope);
    }, 350);
}

function showLoveLetter(index, envelope) {
    let modal = document.getElementById("love-letter-modal");

    if (!modal) {
        modal = document.createElement("div");
        modal.id = "love-letter-modal";
        modal.className = "love-letter-modal";

        modal.innerHTML = `
            <div class="love-letter-overlay"></div>

            <article
                class="love-letter-paper"
                role="dialog"
                aria-modal="true"
                aria-labelledby="love-letter-modal-title"
                dir="rtl"
            >
                <button
                    type="button"
                    class="love-letter-close"
                    aria-label="إغلاق الجواب"
                >×</button>

                <p class="love-letter-small-label" dir="ltr">
                    A LITTLE PIECE OF MY HEART ♡
                </p>

                <h2 id="love-letter-modal-title" dir="ltr"></h2>

                <div class="love-letter-message"></div>

                <p class="love-letter-signature">
                    With all my love ♡
                </p>
            </article>
        `;

        document.body.appendChild(modal);

        modal.querySelector(".love-letter-overlay")
            .addEventListener("click", closeLoveLetter);

        modal.querySelector(".love-letter-close")
            .addEventListener("click", closeLoveLetter);

        modal.addEventListener("click", function(event) {
            if (event.target === modal) {
                closeLoveLetter();
            }
        });
    }

    const letter = loveLetters[index];

    modal.dataset.letterIndex = index;
    modal.dataset.envelopeIndex = Array.from(
        document.querySelectorAll(".letter-envelope")
    ).indexOf(envelope);

    modal.querySelector("#love-letter-modal-title").textContent =
        letter.title;

    modal.querySelector(".love-letter-message").textContent =
        letter.message;

    modal.style.display = "flex";
    document.body.style.overflow = "hidden";

    envelope.classList.add("is-read");
    envelope.querySelector(".envelope-seal").textContent = "♥";

    readLetters.add(index);
}

function closeLoveLetter() {
    const modal = document.getElementById("love-letter-modal");

    if (modal) {
        modal.style.display = "none";
    }

    document.body.style.overflow = "";

    document.querySelectorAll(".letter-envelope").forEach(
        function(envelope) {
            envelope.classList.remove("is-open");
        }
    );
}



