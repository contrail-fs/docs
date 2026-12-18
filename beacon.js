// Help Scout Beacon (support chat button).
// Mintlify loads every .js file in this repository on all pages.
!function(e,t,n){function a(){var e=t.getElementsByTagName("script")[0],n=t.createElement("script");n.type="text/javascript",n.async=!0,n.src="https://beacon-v2.helpscout.net",e.parentNode.insertBefore(n,e)}if(e.Beacon=n=function(t,n,a){e.Beacon.readyQueue.push({method:t,options:n,data:a})},n.readyQueue=[],"complete"===t.readyState)return a();e.attachEvent?e.attachEvent("onload",a):e.addEventListener("load",a,!1)}(window,document,window.Beacon||function(){});
window.Beacon('init', '3e90cb38-ed54-420e-8209-4d9969ed0a42');

// Mintlify changes pages without a reload, so report each page to the Beacon.
window.addEventListener('mintlify:navigate', function () {
  window.Beacon('event', { type: 'page-viewed', url: document.location.href, title: document.title });
});

// The "Support" link in the menu opens the Beacon. If the Beacon didn't load
// (e.g. blocked by an ad blocker), the link still opens an email.
document.addEventListener('click', function (event) {
  var link = event.target.closest && event.target.closest('a[href^="mailto:support@contrail.shop"]');
  if (!link || link.textContent.trim() !== 'Support') return;
  if (!document.querySelector('#beacon-container iframe')) return;
  event.preventDefault();
  event.stopPropagation();
  // On small screens the link is inside a menu: close it, so it doesn't hold the focus.
  var menu = link.closest('[role="dialog"]');
  if (menu) {
    menu.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', code: 'Escape', bubbles: true }));
  }
  window.Beacon('open');
}, true);
