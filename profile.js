(() => {
  const record = document.getElementById('record')
  const sheet = document.getElementById('sheet')
  document.querySelectorAll('[data-profile]').forEach(button => {
    button.addEventListener('click', () => {
      const template = document.getElementById('record-' + button.dataset.profile)
      sheet.replaceChildren(template.content.cloneNode(true))
      record.showModal()
      record.scrollTop = 0
    })
  })
  record.addEventListener('click', event => {
    if (event.target !== record) return
    const r = record.getBoundingClientRect()
    if (event.clientX < r.left || event.clientX > r.right ||
        event.clientY < r.top || event.clientY > r.bottom) record.close()
  })
  record.addEventListener('close', () => sheet.replaceChildren())
})()
