// Przełączanie trybu ciemnego i jasnego

// document to reprezentacja całej strony HTML (DOM)
document.addEventListener('DOMContentLoaded', () => {
  const themeToggle = document.getElementById('themeToggle'); //szuka w HTML elementu id="themeToggle" i zapisuje odwołanie do niego

  themeToggle.addEventListener('click', () => { //nasłuchuje na kliknięcie i funkcja w środku wywoła się w momencie kliknięcia
    const isDark = document.body.classList.toggle('dark-mode'); // jeśli nie ma klasy dark-mode to dodaje i zwraca true, a jeżeli ma to usuwa ją i zwraca false i zapisuje do zmiennej isDark, przęgladarka stosuje style z body.dark-mode z css-a
    themeToggle.textContent = isDark ? 'Tryb jasny' : 'Tryb ciemny'; //zmiana napisu na przycisku, wykorzystuje zmieną isDark zapisaną linijkę wyżej
  });
});
