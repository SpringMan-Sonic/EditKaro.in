
const filters = document.querySelectorAll('.filter')
const cards = document.querySelectorAll('.card')
const searchInput = document.getElementById('search')

filters.forEach(f => {
  f.addEventListener('click', () => {
    filters.forEach(btn => btn.classList.remove('active'))
    f.classList.add('active')
    const category = f.getAttribute('data-category')
    cards.forEach(card => {
      if (category === 'all' || card.dataset.category === category) {
        card.style.display = 'block'
      } else {
        card.style.display = 'none'
      }
    })
  })
})

searchInput.addEventListener('input', () => {
  const query = searchInput.value.toLowerCase()
  cards.forEach(card => {
    const overlayText = card.querySelector('.overlay').textContent.toLowerCase()
    if (overlayText.includes(query)) {
      card.style.display = 'block'
    } else {
      card.style.display = 'none'
    }
  })
})

document.querySelectorAll('.card video').forEach(video => {
  video.addEventListener('mouseenter', () => video.play())
  video.addEventListener('mouseleave', () => video.pause())
})
