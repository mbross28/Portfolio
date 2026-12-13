
  const video = document.getElementById("videoJeu");
  const btnStop = document.getElementById("btnDemoJeu");
	
  btnStop.addEventListener("click", () => {
    video.pause();
    video.currentTime = 0;
	document.getElementById('demoJeu').close();	
  });

	document.querySelectorAll('.flip-card').forEach(card => {
  card.addEventListener('click', (e) => {
    // Évite de retourner la carte si on clique sur un bouton ou un lien à l'intérieur
    if (e.target.closest('a, button')) return;
    card.classList.toggle('is-flipped');
  });
});
