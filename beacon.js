// Help Scout Beacon (support chat button).
// Mintlify loads every .js file in this repository on all pages.
!function(e,t,n){function a(){var e=t.getElementsByTagName("script")[0],n=t.createElement("script");n.type="text/javascript",n.async=!0,n.src="https://beacon-v2.helpscout.net",e.parentNode.insertBefore(n,e)}if(e.Beacon=n=function(t,n,a){e.Beacon.readyQueue.push({method:t,options:n,data:a})},n.readyQueue=[],"complete"===t.readyState)return a();e.attachEvent?e.attachEvent("onload",a):e.addEventListener("load",a,!1)}(window,document,window.Beacon||function(){});
window.Beacon('init', '3e90cb38-ed54-420e-8209-4d9969ed0a42');

// Mintlify changes pages without a reload, so report each page to the Beacon.
window.addEventListener('mintlify:navigate', function () {
  window.Beacon('event', { type: 'page-viewed', url: document.location.href, title: document.title });
});

// Links to "#contact" ("Support" in the menu, "Contact us" in the articles) open the Beacon.
// If it didn't load (e.g. blocked by an ad blocker), they open an email instead.
// Don't write the email address into the pages: Cloudflare replaces it with "[email protected]",
// which also breaks the links. That's why it is put together here.
function contactSupport() {
  if (document.querySelector('#beacon-container iframe')) {
    window.Beacon('open');
  } else {
    window.location.href = 'mailto:' + ['support', 'contrail.shop'].join('@');
  }
}

function onContactLink(event) {
  if (event.type === 'keydown' && event.key !== 'Enter') return;
  if (!event.target.closest) return;
  var selector = 'a[href$="#contact"]';
  var link = event.target.closest(selector);
  // Cards are clickable as a whole, also outside of the link they contain.
  var card = event.target.closest('[role="link"]');
  if (!link && !(card && card.querySelector(selector))) return;
  event.preventDefault();
  event.stopPropagation();
  // On small screens the link is inside a menu: close it, so it doesn't hold the focus.
  var menu = event.target.closest('[role="dialog"]');
  if (menu) {
    menu.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', code: 'Escape', bubbles: true }));
  }
  contactSupport();
}

window.addEventListener('click', onContactLink, true);
window.addEventListener('keydown', onContactLink, true);
