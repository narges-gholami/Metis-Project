
// btn header part

let pgeMenuBtn = document.querySelector('.pge-menu-btn')
let pageMenuItems = document.querySelector('.page-menu-items')
let overlaymenu = document.querySelector('.overlaymenu')

pgeMenuBtn.addEventListener('click', function () {
    pageMenuItems.classList.toggle('show')
    overlaymenu.classList.add('show')
})


overlaymenu.addEventListener('click', function () {
    pageMenuItems.classList.remove('show')
    if (overlaymenu.classList.contains('show')) {
        overlaymenu.classList.remove('show')
    }
})

/////////////////////////////////////////////////////////////

//search icon header part

let searchIcon = document.querySelector('.search-icon')
let searchPopup = document.querySelector('.search-popup')

searchIcon.addEventListener('click', function () {
    searchPopup.classList.add('show')
})

let closeSearch = document.querySelector('.close-search')
closeSearch.addEventListener('click', function () {
    searchPopup.classList.remove('show')
})

let overlaySearch = document.querySelector('.overlay')
overlaySearch.addEventListener('click', function () {
    searchPopup.classList.remove('show')
})

///////////////////////////////////////////////////////////////

//click to show contact menu in navbar

let contactHasMenu = document.querySelector('.contact-has-menu')
let megaumenuContact = document.querySelector('.megaumenu-contact')


contactHasMenu.addEventListener('click', function () {
    megaumenuContact.classList.toggle('show')
})

// neon.addEventListener('mouseenter',function(){
//     neon.classList.toggle('show')

// })

///////////////////////////////////////////////////////////////////////


// mobilemenu 

let mobileMenu = document.querySelector('.mobile-menu')
let navbarList = document.querySelector('.navbar-list')
let closeMobile = document.querySelector('.close-mobile')
let subArrow = document.querySelector('.subarrow')
let megumenuEcosystem = document.querySelector('.megumenu-ecosystem')
let subarrowCompany = document.querySelector('.subarrow-company')
let megamenuCompany = document.querySelector('.megamenu-company')
let subarrowContact = document.querySelector('.subarrow-contact')

let megaumenuContactt = document.querySelector('.megaumenu-contact')

mobileMenu.addEventListener('click', function () {
    navbarList.classList.toggle('active')
})

closeMobile.addEventListener('click', function () {
    navbarList.classList.remove('active')
})

subArrow.addEventListener('click', function () {
    megumenuEcosystem.classList.toggle('active')
})

subarrowCompany.addEventListener('click', function () {
    megamenuCompany.classList.toggle('active')
})

subarrowContact.addEventListener('click', function () {
    megaumenuContactt.classList.toggle('active')

})


////////////////////////////////

// acooordion js

const accordionBtn = document.querySelectorAll('.accordion-btn')
const platformImgOverlay = document.querySelectorAll('.platform-img-overlay')


for (let i = 0; i < accordionBtn.length; i++) {
    // console.log(accordionBtn[i])
    accordionBtn[i].addEventListener('click', function () {
        let ccordionCurrent = this
        let currentImage = platformImgOverlay[i]

        // console.log(ccordionCurrent)
        ccordionCurrent.classList.toggle('active')
        let panel = ccordionCurrent.nextElementSibling
        console.log(panel)

        if (panel.style.maxHeight) {
            panel.style.maxHeight = null

        } else {
            panel.style.maxHeight = panel.scrollHeight + 'px'
        }


        // close all another accors

        for (let j = 0; j < accordionBtn.length; j++) {
            if (accordionBtn[j] !== ccordionCurrent) {
                accordionBtn[j].classList.remove('active')
                let panel = accordionBtn[j].nextElementSibling
                panel.style.maxHeight = null
            }
        }


        // scale images

        for (let q = 0; q < platformImgOverlay.length; q++) {

            let imageAco = platformImgOverlay[q]
            if (imageAco === currentImage) {
                imageAco.classList.add('resize')
            } else {
                imageAco.classList.remove('resize')
            }
        }

    })

}/*  */


//////////////////////////////////////////////////////////


// decentralized-boxes js 

let decentralizedBoxesClick = document.querySelectorAll('.decentralized-col')

decentralizedBoxesClick.forEach(item => {
    item.addEventListener('click', function () {
        item.classList.toggle('active')
    })
})


//////////////////////////////////////////////////////

//scroll to top
const upBtn = document.querySelector(".go-to-up");
window.addEventListener("scroll", function () {
    let pageScroll = pageYOffset;
    if (pageScroll > 400) {
        upBtn.classList.add("show");
    } else {
        upBtn.classList.remove("show");
    }

    upBtn.addEventListener("click", function () {
        window.scrollTo(0, 0);
    });
});

////////////////////////////////////////////////////////////////////

//support form

const supportBtn = document.querySelector('.support-icon')
const supportOverlay = document.querySelector('.support-overlay')
const supportForm = document.querySelector('.support-form')

supportBtn.addEventListener('click',function(){
    supportBtn.classList.add('hide')
    supportOverlay.classList.add('show')
    supportForm.classList.add('show')
})

supportOverlay.addEventListener('click',function(){
    supportOverlay.classList.remove('show')
    supportForm.classList.remove('show')
    supportBtn.classList.remove('hide')
})

// const supportBtn = document.querySelector(".support-icon");
// const supportOverlay = document.querySelector(".support-overlay");
// const supportForm = document.querySelector(".support-form");

// supportBtn.addEventListener("click", function () {
//   supportBtn.classList.add("hide");
//   supportForm.classList.add("show");
//   supportOverlay.classList.add("show");
// });

// supportOverlay.addEventListener("click", function () {
//   supportBtn.classList.remove("hide");
//   supportOverlay.classList.remove("show");
//   supportForm.classList.remove("show");
// });
