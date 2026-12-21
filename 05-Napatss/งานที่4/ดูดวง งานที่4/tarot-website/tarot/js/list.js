document.getElementById("list").innerHTML = CARDS.map(([name, icon, meaning]) =>
  `<article class="card"><b>${icon}</b><h3>${name}</h3><p>${meaning}</p></article>`).join("");
