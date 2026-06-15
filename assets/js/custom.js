let count = document.querySelectorAll(".count")
let arr = Array.from(count)

arr.map(function (item) {
	let startnumber = 0

	function counterup() {
		startnumber++
		item.innerHTML = startnumber

		if (startnumber == item.dataset.number) {
			clearInterval(stop)
		}
	}

	let stop = setInterval(function () {
		counterup()
	}, 50)

})

var swiper = new swiper('.mySwiper', {
	pagination: '.swiper-pagination',
	slidesPerView: 5,
	autoplayDisableOnInteraction: true,
	centeredSlides: true,
	spaceBetween: 0,
	loop: true,
	pagination: {
		el: '.swiper-pagination',
		clickable: true,
	},
	centeredSlides: true,
	autoplay: {
		delay: 3000,
		disableOnInteraction: false,
	},
});
