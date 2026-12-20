const dialog=document.querySelector('#watch-dialog');
document.querySelectorAll('[data-watch]').forEach(btn=>btn.addEventListener('click',()=>{document.querySelector('#watch-title').textContent=btn.dataset.watch+' 공개 예정';dialog.showModal();}));
