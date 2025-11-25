const pageNavWrapper = document.querySelector('#navbarSupportedContent');
		const pageNavAnchors = document.querySelectorAll('#navbarSupportedContent a');
		/* const lastMenuElement = document.querySelector('#navbarSupportedContent > ul > li:last-child a'); */
		const toggleButton = document.querySelector('.navbar-toggler');
		const ikona = document.querySelector('.navIcon');
		const dropdownElementList = document.querySelectorAll('.dropdown-toggle')
		const dropdownList = [...dropdownElementList].map(dropdownToggleEl => new bootstrap.Dropdown(dropdownToggleEl))

		let bsPageNav = null;
		if (pageNavWrapper && pageNavAnchors) {
		  //const bsPageNav = new bootstrap.Collapse(pageNav);
		  bsPageNav = bootstrap.Collapse.getOrCreateInstance(pageNavWrapper, { toggle: false });
		  function closeHamburger() {
			if (bsPageNav) bsPageNav.hide();
			ikona.classList.remove("aktivni_ikona");
		  }
		  for (let i = 0; i < pageNavAnchors.length; i++) {
			if (!pageNavAnchors[i].classList.contains('dropdown-toggle')) {
				pageNavAnchors[i].addEventListener('click', closeHamburger);
			}
			
		  }
		  document.addEventListener('keydown', function(event) {
			var key = event.key || event.keyCode;
			if (key === 'Escape' || key === 'Esc' || key === 27) {
				closeHamburger();
			}
		})
		/*
		lastMenuElement.addEventListener('keydown', function(event) {
			if (event.key === 'Tab' || event.keyCode === 9) {
				if ( event.shiftKey ) {
					return false;
				} else {
					closeHamburger();
				}
			}
		})
		*/
		toggleButton.addEventListener('click', function() {
			ikona.classList.toggle("aktivni_ikona");
		})
		}

/* SLIDER */
/*
const myCarouselElement = document.querySelector('#carouselExampleCaptions')
const carousel = new bootstrap.Carousel(myCarouselElement, {
  ride: false
})
*/
/* horizontální vysouvání menu*/
/*const largeWindow = window.matchMedia('(min-width: 1200px)');
const menu = document.getElementById('navbarSupportedContent');
if (largeWindow.matches) {
	menu.classList.add('collapse-horizontal');
} else {
	menu.classList.remove('collapse-horizontal');
}*/
