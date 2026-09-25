// Page behaviour: on touch screens the first tap fans a deck instead of opening a card.
(function () {
  document.querySelectorAll('.deck').forEach(function (deck) {
    deck.addEventListener('click', function (e) {
      if (window.matchMedia('(hover: none)').matches && !deck.classList.contains('is-fanned')) {
        e.preventDefault();
        deck.classList.add('is-fanned');
      }
    });
  });
})();
