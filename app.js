const nav = document.querySelector('[data-nav]');
if (nav) {
  const current = document.body.dataset.page;
  const links = [['prompts','Prompts','prompts.PNG'],['home','Home','home.PNG'],['profile','Family','profile.PNG'],['achievements','Goals','achievements.PNG']];
  nav.innerHTML = links.map(([page,label,icon]) => `<a href="${page}.html"${page === current ? ' aria-current="page"' : ''}><img src="images/${icon}" alt=""><span>${label}</span></a>`).join('');
}
