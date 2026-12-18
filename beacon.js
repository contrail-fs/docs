// Help Scout Beacon (support chat button).
// Mintlify loads every .js file in this repository on all pages.
!function(e,t,n){function a(){var e=t.getElementsByTagName("script")[0],n=t.createElement("script");n.type="text/javascript",n.async=!0,n.src="https://beacon-v2.helpscout.net",e.parentNode.insertBefore(n,e)}if(e.Beacon=n=function(t,n,a){e.Beacon.readyQueue.push({method:t,options:n,data:a})},n.readyQueue=[],"complete"===t.readyState)return a();e.attachEvent?e.attachEvent("onload",a):e.addEventListener("load",a,!1)}(window,document,window.Beacon||function(){});
window.Beacon('init', '3e90cb38-ed54-420e-8209-4d9969ed0a42');

// Mintlify changes pages without a reload, so report each page to the Beacon.
window.addEventListener('mintlify:navigate', function () {
  window.Beacon('event', { type: 'page-viewed', url: document.location.href, title: document.title });
});
