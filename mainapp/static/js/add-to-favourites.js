function setFavs(productId) {
  if (favourites.includes(productId)) {
    favourites = favourites.filter(id => id !== productId);
  } else {
    favourites.push(productId);
  }

  localStorage.setItem('favs', JSON.stringify(favourites));
}