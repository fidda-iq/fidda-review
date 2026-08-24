/* ========================================= */
/* المتغيرات */
/* ========================================= */

let ratingValue = 0;

let currentQuestion = 1;

const totalQuestions = 5;


/* ========================================= */
/* عناصر الصفحة */
/* ========================================= */

const customerStep =
    document.getElementById("customerStep");

const reviewStep =
    document.getElementById("reviewStep");

const continueButton =
    document.getElementById("continueButton");

const orderNumber =
    document.getElementById("orderNumber");

const customerName =
    document.getElementById("customerName");

const progressFill =
    document.getElementById("progressFill");

const currentStep =
    document.getElementById("currentStep");

const stepTitle =
    document.getElementById("stepTitle");


/* ========================================= */
/* عبارات التقييم */
/* ========================================= */

const ratingMessages = {

    1:
        "نأسف أن تجربتك لم تكن كما توقعت.",

    2:
        "نأسف أن التجربة لم تكن بالمستوى الذي نطمح إليه.",

    3:
        "شكرًا لك على تقييم تجربتك معنا.",

    4:
        "يسعدنا أن تجربتك كانت رائعة.",

    5:
        "سعداء جدًا لأنك أحببت تجربتك مع فِضّة 🤍"

};


/* ========================================= */
/* بدء التقييم */
/* ========================================= */

continueButton.addEventListener(
    "click",
    function () {

        if (
            orderNumber.value.trim() === ""
        ) {

            showError(orderNumber);

            orderNumber.focus();

            return;
        }


        customerStep.classList.add(
            "hidden"
        );


        reviewStep.classList.remove(
            "hidden"
        );


        showQuestion(1);

    }
);


/* ========================================= */
/* Enter في رقم الطلب */
/* ========================================= */

orderNumber.addEventListener(
    "keydown",
    function (event) {

        if (event.key === "Enter") {

            event.preventDefault();

            continueButton.click();

        }

    }
);


/* ========================================= */
/* عرض السؤال */
/* ========================================= */

function showQuestion(number) {

    const question =
        document.getElementById(
            "question" + number
        );


    if (!question) {
        return;
    }


    question.classList.remove(
        "completed"
    );


    question.classList.add(
        "visible"
    );


    currentQuestion =
        number;


    updateProgress(number);


    setTimeout(
        function () {

            question.scrollIntoView({

                behavior: "smooth",

                block: "center"

            });

        },
        100
    );


    updateEditHint();

}


/* ========================================= */
/* الانتقال للسؤال التالي */
/* ========================================= */

function goToNext(number) {

    showQuestion(number);

}


/* ========================================= */
/* شريط التقدم */
/* ========================================= */

function updateProgress(number) {

    const percentage =
        (number / totalQuestions) * 100;


    progressFill.style.width =
        percentage + "%";


    currentStep.textContent =
        number;


    const titles = {

        1: "التقييم",

        2: "رأيك بالمنتج",

        3: "ما أعجبك",

        4: "نصيحتك",

        5: "صورة المنتج"

    };


    stepTitle.textContent =
        titles[number];

}


/* ========================================= */
/* النجوم */
/* ========================================= */

const starButtons = document.querySelectorAll(".stars button");

starButtons.forEach(function (star) {

    /* عند مرور الماوس */
    star.addEventListener("mouseenter", function () {

        const hoverRating = Number(this.dataset.rating);

        starButtons.forEach(function (item) {

            const value = Number(item.dataset.rating);

            item.classList.toggle(
                "hovered",
                value <= hoverRating
            );

        });

    });


    /* عند خروج الماوس */
    star.addEventListener("mouseleave", function () {

        starButtons.forEach(function (item) {

            item.classList.remove("hovered");

        });

        /* إعادة الاختيار المثبت بعد خروج الماوس */
        starButtons.forEach(function (item) {

            const value = Number(item.dataset.rating);

            item.classList.toggle(
                "selected",
                value <= ratingValue
            );

        });

    });


    /* عند الضغط */
    star.addEventListener("click", function (event) {

        event.stopPropagation();

        ratingValue = Number(this.dataset.rating);


        /* تثبيت عدد النجوم المختار */
        starButtons.forEach(function (item) {

            const value = Number(item.dataset.rating);

            item.classList.toggle(
                "selected",
                value <= ratingValue
            );

        });


        const message =
            document.getElementById("ratingMessage");

        message.textContent =
            ratingMessages[ratingValue];


        setTimeout(function () {

            goToNext(2);

        }, 450);

    });

});


/* ========================================= */
/* الرأي */
/* ========================================= */

const review =
    document.getElementById("review");

const characterCount =
    document.getElementById(
        "characterCount"
    );


review.addEventListener(
    "input",
    function () {

        characterCount.textContent =
            this.value.length;

    }
);


/* ========================================= */
/* النصيحة */
/* ========================================= */

const advice =
    document.getElementById("advice");

const adviceCount =
    document.getElementById(
        "adviceCount"
    );


advice.addEventListener(
    "input",
    function () {

        adviceCount.textContent =
            this.value.length;

    }
);


/* ========================================= */
/* أزرار المتابعة */
/* ========================================= */

document
    .querySelectorAll(".next-button")
    .forEach(
        function (button) {

            button.addEventListener(
                "click",
                function (event) {

                    event.stopPropagation();


                    const next =
                        Number(
                            this.dataset.next
                        );


                    const current =
                        next - 1;


                    if (current === 2) {

                        if (
                            review.value.trim() === ""
                        ) {

                            showError(review);

                            review.focus();

                            return;
                        }

                    }


                    markCompleted(current);

                    goToNext(next);

                }
            );

        }
    );


/* ========================================= */
/* التخطي */
/* ========================================= */

document
    .querySelectorAll(".skip-button")
    .forEach(
        function (button) {

            button.addEventListener(
                "click",
                function (event) {

                    event.stopPropagation();


                    const next =
                        Number(
                            this.dataset.next
                        );


                    const current =
                        next - 1;


                    markCompleted(current);

                    goToNext(next);

                }
            );

        }
    );


/* ========================================= */
/* تحويل السؤال إلى سابق */
/* ========================================= */

function markCompleted(number) {

    const question =
        document.getElementById(
            "question" + number
        );


    if (!question) {
        return;
    }


    question.classList.add(
        "completed"
    );

}


/* ========================================= */
/* تعديل سؤال سابق */
/* ========================================= */

document
    .querySelectorAll(".question-card")
    .forEach(
        function (card) {

            card.addEventListener(
                "click",
                function (event) {

                    if (
                        !card.classList.contains(
                            "completed"
                        )
                    ) {

                        return;
                    }


                    if (
                        event.target.closest(
                            "button"
                        )
                    ) {

                        return;
                    }


                    card.classList.remove(
                        "completed"
                    );


                    card.classList.add(
                        "visible"
                    );


                    const number =
                        Number(
                            card.dataset.step
                        );


                    currentQuestion =
                        number;


                    updateProgress(
                        number
                    );


                    card.scrollIntoView({

                        behavior: "smooth",

                        block: "center"

                    });


                    updateEditHint();

                }
            );

        }
    );


/* ========================================= */
/* خيارات ما أعجب الزبون */
/* ========================================= */

document
    .querySelectorAll(".like-option")
    .forEach(
        function (option) {

            option.addEventListener(
                "click",
                function (event) {

                    event.stopPropagation();


                    this.classList.toggle(
                        "selected"
                    );

                }
            );

        }
    );


/* ========================================= */
/* Enter في سؤال ما أعجبك */
/* ========================================= */

const question3 =
    document.getElementById("question3");

question3.addEventListener(
    "keydown",
    function (event) {

        if (event.key !== "Enter") {
            return;
        }

        event.preventDefault();
        event.stopPropagation();

        const nextButton =
            question3.querySelector(
                '.next-button[data-next="4"]'
            );

        if (nextButton) {
            nextButton.click();
        }

    }
);


/* ========================================= */
/* Enter في الرأي */
/* ========================================= */

review.addEventListener(
    "keydown",
    function (event) {

        if (
            event.key === "Enter"
        ) {

            if (event.shiftKey) {
                return;
            }


            event.preventDefault();


            document
                .querySelector(
                    "#question2 .next-button"
                )
                .click();

        }

    }
);


/* ========================================= */
/* Enter في النصيحة */
/* ========================================= */

advice.addEventListener(
    "keydown",
    function (event) {

        if (
            event.key === "Enter"
        ) {

            if (event.shiftKey) {
                return;
            }


            event.preventDefault();


            document
                .querySelector(
                    "#question4 .next-button"
                )
                .click();

        }

    }
);


/* ========================================= */
/* رفع الصورة */
/* ========================================= */

const productImage =
    document.getElementById(
        "productImage"
    );


const imagePreview =
    document.getElementById(
        "imagePreview"
    );


productImage.addEventListener(
    "change",
    function () {

        const file =
            this.files[0];


        if (!file) {
            return;
        }


        if (
            file.size >
            5 * 1024 * 1024
        ) {

            alert(
                "حجم الصورة يجب ألا يتجاوز 5MB."
            );


            this.value = "";

            return;
        }


        if (
            file.type !== "image/jpeg" &&
            file.type !== "image/png"
        ) {

            alert(
                "يرجى اختيار صورة بصيغة JPG أو PNG."
            );


            this.value = "";

            return;
        }


        const reader =
            new FileReader();


        reader.onload =
            function (event) {

                imagePreview.innerHTML = `

                    <img
                        src="${event.target.result}"
                        alt="صورة المنتج">

                `;

            };


        reader.readAsDataURL(file);

    }
);


/* ========================================= */
/* تخطي الصورة */
/* ========================================= */

document
    .getElementById("skipPhoto")
    .addEventListener(
        "click",
        function () {

            markCompleted(5);

            submitReview();

        }
    );


/* ========================================= */
/* إرسال التقييم */
/* ========================================= */

const submitButton =
    document.getElementById("submitReview");


submitButton.addEventListener(
    "click",
    function () {

        submitReview();

    }
);


async function submitReview() {

    if (ratingValue === 0) {

        alert("يرجى اختيار تقييم النجوم أولاً.");

        return;
    }


    if (review.value.trim() === "") {

        alert("يرجى كتابة رأيك بالمنتج.");

        review.focus();

        return;
    }


    /* منع الضغط المتكرر */

    submitButton.disabled = true;

    submitButton.dataset.originalText =
        submitButton.innerHTML;


    submitButton.innerHTML = `
        <span class="loading-spinner"></span>
        <span>جارٍ إرسال التقييم</span>
    `;

    submitButton.classList.add("loading");


    const supabaseClient =
        window.supabase.createClient(
            "https://getwieixmpxiyrpbueyb.supabase.co",
            "sb_publishable_UCnE6iOpQ2B6jm7YNw-jwA_cgclysU5"
        );


    const selectedLikes = [];


    document
        .querySelectorAll(".like-option.selected")
        .forEach(function (option) {

            selectedLikes.push(
                option.textContent.trim()
            );

        });


/* ========================================= */
/* رفع صورة التقييم */
/* ========================================= */

let imageUrl = null;

const selectedImage =
    productImage.files[0];


if (selectedImage) {

    const fileExtension =
        selectedImage.name
            .split(".")
            .pop()
            .toLowerCase();

    const fileName =
        `review-${Date.now()}-${Math.random()
            .toString(36)
            .substring(2, 10)}.${fileExtension}`;


    const filePath =
        `reviews/${fileName}`;


    const {
        error: uploadError
    } =
        await supabaseClient
            .storage
            .from("review-images")
            .upload(
                filePath,
                selectedImage,
                {
                    cacheControl: "3600",
                    upsert: false,
                    contentType: selectedImage.type
                }
            );


    if (uploadError) {

        console.error(
            "Storage Upload Error:",
            uploadError
        );


        alert(
            "تعذر رفع الصورة.\n\n" +
            uploadError.message
        );


        submitButton.disabled = false;

        submitButton.classList.remove(
            "loading"
        );

        submitButton.innerHTML =
            submitButton.dataset.originalText;

        return;
    }


    const {
        data: publicUrlData
    } =
        supabaseClient
            .storage
            .from("review-images")
            .getPublicUrl(filePath);


    imageUrl =
        publicUrlData.publicUrl;

}


/* ========================================= */
/* بيانات التقييم */
/* ========================================= */

const reviewData = {

    order_number:
        orderNumber.value.trim(),

    customer_name:
        customerName.value.trim() || null,

    rating:
        ratingValue,

    review:
        review.value.trim(),

    likes:
        selectedLikes.length > 0
            ? selectedLikes
            : null,

    advice:
        advice.value.trim() || null,

    image_url:
        imageUrl

};


/* ========================================= */
/* حفظ التقييم */
/* ========================================= */

const { error } =
    await supabaseClient
        .from("reviews")
        .insert(reviewData);


    if (error) {

        console.error(
            "Supabase Error:",
            error
        );


        alert(
            "خطأ Supabase:\n\n" +
            error.message
        );


        /* إعادة الزر لوضعه الطبيعي */

        submitButton.disabled = false;

        submitButton.classList.remove(
            "loading"
        );

        submitButton.innerHTML =
            submitButton.dataset.originalText;


        return;
    }


    const reviewStep =
        document.getElementById(
            "reviewStep"
        );


    const successStep =
        document.getElementById(
            "successStep"
        );


    if (reviewStep) {

        reviewStep.style.display =
            "none";

    }


    if (successStep) {

        successStep.classList.remove(
            "hidden"
        );

        successStep.style.display =
            "block";

        successStep.style.visibility =
            "visible";

        successStep.style.opacity =
            "1";

    }


    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

}


/* ========================================= */
/* إظهار خطأ الحقل */
/* ========================================= */

function showError(element) {

    element.style.borderColor =
        "#a33";


    element.style.boxShadow =
        "0 0 0 4px rgba(170,50,50,.10)";


    setTimeout(
        function () {

            element.style.borderColor = "";

            element.style.boxShadow = "";

        },
        1000
    );

}


/* ========================================= */
/* ملاحظة التعديل */
/* ========================================= */

function updateEditHint() {

    const hint =
        document.getElementById(
            "editHint"
        );


    hint.style.display =
        currentQuestion > 1
            ? "block"
            : "none";

}


/* ========================================= */
/* البداية */
/* ========================================= */

updateProgress(1);