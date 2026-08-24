/* ========================================= */
/* إعداد Supabase */
/* ========================================= */

const supabaseClient =
    window.supabase.createClient(
        "https://getwieixmpxiyrpbueyb.supabase.co",
        "sb_publishable_UCnE6iOpQ2B6jm7YNw-jwA_cgclysU5"
    );


/* ========================================= */
/* عناصر الصفحة */
/* ========================================= */

const loginScreen =
    document.getElementById("loginScreen");

const dashboard =
    document.getElementById("dashboard");

const loginForm =
    document.getElementById("loginForm");

const email =
    document.getElementById("email");

const password =
    document.getElementById("password");

const loginButton =
    document.getElementById("loginButton");

const loginError =
    document.getElementById("loginError");

const logoutButton =
    document.getElementById("logoutButton");

const refreshButton =
    document.getElementById("refreshButton");

const loading =
    document.getElementById("loading");

const emptyState =
    document.getElementById("emptyState");

const noResultsState =
    document.getElementById("noResultsState");

const reviewsList =
    document.getElementById("reviewsList");

const totalReviews =
    document.getElementById("totalReviews");

const averageRating =
    document.getElementById("averageRating");

const fiveStarReviews =
    document.getElementById("fiveStarReviews");

const searchInput =
    document.getElementById("searchInput");

const ratingFilter =
    document.getElementById("ratingFilter");

const dateFilter =
    document.getElementById("dateFilter");

const resetFilters =
    document.getElementById("resetFilters");

const resultsCount =
    document.getElementById("resultsCount");


/* ========================================= */
/* تخزين جميع التقييمات */
/* ========================================= */

let allReviews = [];


/* ========================================= */
/* تسجيل الدخول */
/* ========================================= */

loginForm.addEventListener(
    "submit",
    async function (event) {

        event.preventDefault();

        loginError.textContent = "";

        loginButton.disabled = true;

        loginButton.textContent =
            "جارٍ تسجيل الدخول...";


        const {
            data,
            error
        } =
            await supabaseClient.auth
                .signInWithPassword({

                    email:
                        email.value.trim(),

                    password:
                        password.value

                });


        if (error) {

            console.error(
                "Supabase Login Error:",
                error
            );


            loginError.textContent =
                error.message;


            loginButton.disabled = false;

            loginButton.textContent =
                "تسجيل الدخول";

            return;
        }


        if (data.session) {

            showDashboard();

        }

    }
);


/* ========================================= */
/* إظهار لوحة النتائج */
/* ========================================= */

function showDashboard() {

    loginScreen.classList.add(
        "hidden"
    );

    dashboard.classList.remove(
        "hidden"
    );

    loadReviews();

}


/* ========================================= */
/* تحميل التقييمات */
/* ========================================= */

async function loadReviews() {

    loading.classList.remove(
        "hidden"
    );

    emptyState.classList.add(
        "hidden"
    );

    noResultsState.classList.add(
        "hidden"
    );

    reviewsList.innerHTML = "";


    const {
        data,
        error
    } =
        await supabaseClient
            .from("reviews")
            .select("*");


    loading.classList.add(
        "hidden"
    );


    if (error) {

        console.error(
            "Supabase Reviews Error:",
            error
        );


        reviewsList.innerHTML = `

            <div class="empty-state">

                حدث خطأ أثناء تحميل التقييمات.

                <br><br>

                ${escapeHtml(error.message)}

            </div>

        `;

        return;
    }


    allReviews =
        Array.isArray(data)
            ? data
            : [];


    if (allReviews.length === 0) {

        emptyState.classList.remove(
            "hidden"
        );

        updateStats([]);

        resultsCount.textContent =
            "0 نتيجة";

        return;
    }


    /* ترتيب الأحدث أولًا */

    allReviews.sort(
        function (a, b) {

            if (
                a.created_at &&
                b.created_at
            ) {

                return new Date(b.created_at)
                    - new Date(a.created_at);

            }

            return 0;

        }
    );


    updateStats(allReviews);

    applyFilters();

}


/* ========================================= */
/* الإحصائيات */
/* ========================================= */

function updateStats(reviews) {

    const total =
        reviews.length;


    const totalRating =
        reviews.reduce(
            function (sum, item) {

                return sum +
                    Number(item.rating || 0);

            },
            0
        );


    const average =
        total > 0
            ? totalRating / total
            : 0;


    const fiveStars =
        reviews.filter(
            function (item) {

                return Number(item.rating) === 5;

            }
        ).length;


    totalReviews.textContent =
        total;


    averageRating.textContent =
        average.toFixed(1);


    fiveStarReviews.textContent =
        fiveStars;

}


/* ========================================= */
/* تطبيق الفلاتر */
/* ========================================= */

function applyFilters() {

    const search =
        searchInput.value
            .trim()
            .toLowerCase();


    const selectedRating =
        ratingFilter.value;


    const selectedDate =
        dateFilter.value;


    const filtered =
        allReviews.filter(
            function (review) {

                /* ===================== */
                /* البحث */
                /* ===================== */

                const customerName =
                    String(
                        review.customer_name || ""
                    ).toLowerCase();


                const orderNumber =
                    String(
                        review.order_number || ""
                    ).toLowerCase();


                const reviewText =
                    String(
                        review.review || ""
                    ).toLowerCase();


                const advice =
                    String(
                        review.advice || ""
                    ).toLowerCase();


                const likesText =
                    Array.isArray(review.likes)
                        ? review.likes.join(" ").toLowerCase()
                        : String(
                            review.likes || ""
                          ).toLowerCase();


                const matchesSearch =
                    search === "" ||
                    customerName.includes(search) ||
                    orderNumber.includes(search) ||
                    reviewText.includes(search) ||
                    advice.includes(search) ||
                    likesText.includes(search);


                if (!matchesSearch) {

                    return false;

                }


                /* ===================== */
                /* فلتر النجوم */
                /* ===================== */

                if (
                    selectedRating !== "all"
                ) {

                    if (
                        Number(review.rating) !==
                        Number(selectedRating)
                    ) {

                        return false;

                    }

                }


                /* ===================== */
                /* فلتر التاريخ */
                /* ===================== */

                if (
                    selectedDate !== "all"
                ) {

                    if (!review.created_at) {

                        return false;

                    }


                    const reviewDate =
                        new Date(
                            review.created_at
                        );


                    const now =
                        new Date();


                    if (
                        selectedDate === "today"
                    ) {

                        const sameDay =
                            reviewDate.getFullYear() ===
                                now.getFullYear() &&

                            reviewDate.getMonth() ===
                                now.getMonth() &&

                            reviewDate.getDate() ===
                                now.getDate();


                        if (!sameDay) {

                            return false;

                        }

                    }


                    if (
                        selectedDate === "7" ||
                        selectedDate === "30"
                    ) {

                        const days =
                            Number(
                                selectedDate
                            );


                        const limit =
                            new Date();


                        limit.setDate(
                            limit.getDate() - days
                        );


                        if (
                            reviewDate < limit
                        ) {

                            return false;

                        }

                    }

                }


                return true;

            }
        );


    renderReviews(filtered);


    resultsCount.textContent =
        `${filtered.length} نتيجة`;


    if (filtered.length === 0) {

        noResultsState.classList.remove(
            "hidden"
        );

    } else {

        noResultsState.classList.add(
            "hidden"
        );

    }

}


/* ========================================= */
/* عرض التقييمات */
/* ========================================= */

function renderReviews(reviews) {

    reviewsList.innerHTML = "";


    reviews.forEach(
        function (review) {

            const card =
                document.createElement(
                    "div"
                );


            card.className =
                "review-card";


            const customerName =
                review.customer_name ||
                "زبون بدون اسم";


            const orderNumber =
                review.order_number ||
                "غير محدد";


            const rating =
                Number(
                    review.rating || 0
                );


            const stars =
                "★".repeat(rating) +
                "☆".repeat(5 - rating);


            const reviewText =
                review.review ||
                "لم تتم كتابة رأي.";


            card.innerHTML = `

                <div class="review-top">

                    <div>

                        <div class="customer-name">

                            ${escapeHtml(customerName)}

                        </div>


                        <div class="order-number">

                            رقم الطلب:
                            ${escapeHtml(orderNumber)}

                        </div>

                    </div>


                    <div class="review-stars">

                        ${stars}

                    </div>

                </div>


                <div class="review-text">

                    ${escapeHtml(reviewText)}

                </div>

            `;


            /* ================================= */
            /* تاريخ التقييم */
            /* ================================= */

            if (review.created_at) {

                const dateSection =
                    document.createElement(
                        "div"
                    );


                dateSection.className =
                    "review-section";


                dateSection.innerHTML = `

                    <div class="review-section-title">

                        تاريخ التقييم

                    </div>


                    <div class="review-section-text">

                        ${formatDate(
                            review.created_at
                        )}

                    </div>

                `;


                card.appendChild(
                    dateSection
                );

            }


            /* ================================= */
            /* أكثر ما أعجب الزبون */
            /* ================================= */

            if (
                Array.isArray(review.likes) &&
                review.likes.length > 0
            ) {

                const likesSection =
                    document.createElement(
                        "div"
                    );


                likesSection.className =
                    "review-section";


                likesSection.innerHTML = `

                    <div class="review-section-title">

                        أكثر ما أعجب الزبون

                    </div>


                    <div class="likes">

                        ${review.likes.map(
                            function (like) {

                                return `

                                    <span class="like-tag">

                                        ${escapeHtml(like)}

                                    </span>

                                `;

                            }
                        ).join("")}

                    </div>

                `;


                card.appendChild(
                    likesSection
                );

            }


            /* ================================= */
            /* النصيحة */
            /* ================================= */

            if (review.advice) {

                const adviceSection =
                    document.createElement(
                        "div"
                    );


                adviceSection.className =
                    "review-section";


                adviceSection.innerHTML = `

                    <div class="review-section-title">

                        نصيحة الزبون

                    </div>


                    <div class="review-section-text">

                        ${escapeHtml(review.advice)}

                    </div>

                `;


                card.appendChild(
                    adviceSection
                );

            }


            /* ================================= */
            /* صورة المنتج */
            /* ================================= */

            if (review.image_url) {

                const imageSection =
                    document.createElement(
                        "div"
                    );


                imageSection.className =
                    "review-image";


                imageSection.innerHTML = `

                    <img
                        src="${escapeAttribute(
                            review.image_url
                        )}"
                        alt="صورة المنتج">

                `;


                card.appendChild(
                    imageSection
                );

            }


            reviewsList.appendChild(
                card
            );

        }
    );

}


/* ========================================= */
/* تسجيل الخروج */
/* ========================================= */

logoutButton.addEventListener(
    "click",
    async function () {

        await supabaseClient.auth.signOut();


        dashboard.classList.add(
            "hidden"
        );


        loginScreen.classList.remove(
            "hidden"
        );


        loginForm.reset();

        loginError.textContent = "";

    }
);


/* ========================================= */
/* تحديث النتائج */
/* ========================================= */

refreshButton.addEventListener(
    "click",
    function () {

        loadReviews();

    }
);


/* ========================================= */
/* البحث الفوري */
/* ========================================= */

searchInput.addEventListener(
    "input",
    function () {

        applyFilters();

    }
);


/* ========================================= */
/* فلتر النجوم */
/* ========================================= */

ratingFilter.addEventListener(
    "change",
    function () {

        applyFilters();

    }
);


/* ========================================= */
/* فلتر التاريخ */
/* ========================================= */

dateFilter.addEventListener(
    "change",
    function () {

        applyFilters();

    }
);


/* ========================================= */
/* إعادة ضبط الفلاتر */
/* ========================================= */

resetFilters.addEventListener(
    "click",
    function () {

        searchInput.value = "";

        ratingFilter.value =
            "all";

        dateFilter.value =
            "all";

        applyFilters();

    }
);


/* ========================================= */
/* التحقق من الجلسة الموجودة */
/* ========================================= */

async function checkSession() {

    const {
        data
    } =
        await supabaseClient.auth
            .getSession();


    if (data.session) {

        showDashboard();

    }

}


/* ========================================= */
/* تنسيق التاريخ */
/* ========================================= */

function formatDate(value) {

    const date =
        new Date(value);


    return date.toLocaleDateString(
        "ar-IQ",
        {
            year: "numeric",
            month: "long",
            day: "numeric"
        }
    );

}


/* ========================================= */
/* حماية النصوص */
/* ========================================= */

function escapeHtml(value) {

    return String(value)

        .replaceAll(
            "&",
            "&amp;"
        )

        .replaceAll(
            "<",
            "&lt;"
        )

        .replaceAll(
            ">",
            "&gt;"
        )

        .replaceAll(
            '"',
            "&quot;"
        )

        .replaceAll(
            "'",
            "&#039;"
        );

}


function escapeAttribute(value) {

    return String(value)

        .replaceAll(
            "&",
            "&amp;"
        )

        .replaceAll(
            '"',
            "&quot;"
        )

        .replaceAll(
            "<",
            "&lt;"
        )

        .replaceAll(
            ">",
            "&gt;"
        );

}


/* ========================================= */
/* البداية */
/* ========================================= */

checkSession();