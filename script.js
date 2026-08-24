/* =========================================
   MOBILE NAVIGATION
========================================= */

const menuButton =
    document.getElementById("menuButton");

const navigation =
    document.getElementById("navigation");


menuButton.addEventListener("click", () => {

    navigation.classList.toggle("active");

});


document.querySelectorAll("#navigation a")
    .forEach(link => {

        link.addEventListener("click", () => {

            navigation.classList.remove("active");

        });

    });



/* =========================================
   3D PROFILE CARD
========================================= */

const profileCard =
    document.getElementById("profileCard");

const profileArea =
    document.querySelector(".profile-area");


profileArea.addEventListener("mousemove", (event) => {

    const rect =
        profileArea.getBoundingClientRect();


    const x =
        event.clientX - rect.left;

    const y =
        event.clientY - rect.top;


    const centerX =
        rect.width / 2;

    const centerY =
        rect.height / 2;


    const rotateY =
        ((x - centerX) / centerX) * 12;


    const rotateX =
        ((centerY - y) / centerY) * 12;


    profileCard.style.transform = `
        rotateX(${rotateX}deg)
        rotateY(${rotateY}deg)
        translateZ(20px)
    `;

});


profileArea.addEventListener("mouseleave", () => {

    profileCard.style.transform =
        "rotateX(0deg) rotateY(0deg) translateZ(0)";

});



/* =========================================
   CURSOR SHINE
========================================= */

profileArea.addEventListener("mousemove", (event) => {

    const rect =
        profileArea.getBoundingClientRect();


    const x =
        ((event.clientX - rect.left) / rect.width) * 100;


    const y =
        ((event.clientY - rect.top) / rect.height) * 100;


    profileCard.style.setProperty(
        "--mouse-x",
        `${x}%`
    );


    profileCard.style.setProperty(
        "--mouse-y",
        `${y}%`
    );

});



/* =========================================
   CURRENT YEAR
========================================= */

document.getElementById("year").textContent =
    new Date().getFullYear();