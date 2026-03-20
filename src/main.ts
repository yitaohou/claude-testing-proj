import './style.css'

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
  <div class="container">
    <h1>Claude Testing Project</h1>
    <button id="open-modal">Click Me</button>
  </div>

  <div id="modal-overlay" class="hidden">
    <div class="modal">
      <h2>Hello from the modal!</h2>
      <p>You clicked the button. This is a modal built with TypeScript and Vite.</p>
      <button id="close-modal">Close</button>
    </div>
  </div>
`

const openBtn = document.querySelector<HTMLButtonElement>('#open-modal')!
const closeBtn = document.querySelector<HTMLButtonElement>('#close-modal')!
const overlay = document.querySelector<HTMLDivElement>('#modal-overlay')!

openBtn.addEventListener('click', () => {
  overlay.classList.remove('hidden')
})

closeBtn.addEventListener('click', () => {
  overlay.classList.add('hidden')
})

overlay.addEventListener('click', (e) => {
  if (e.target === overlay) {
    overlay.classList.add('hidden')
  }
})
