document.addEventListener('DOMContentLoaded',()=>{
    const navToggle = document.getElementById('nav-toggle');
    const menu = document.getElementById('menu');
    const registerBtn = document.getElementById('register-btn');
    const modal = document.getElementById('modal');
    const modalClose = document.getElementById('modal-close');
    const form = document.getElementById('reg-form');
    const formMsg = document.getElementById('form-msg');

    navToggle && navToggle.addEventListener('click',()=>{
        menu.classList.toggle('show');
    });

    registerBtn && registerBtn.addEventListener('click',()=>{
        modal.setAttribute('aria-hidden','false');
    });
    modalClose && modalClose.addEventListener('click',()=>{
        modal.setAttribute('aria-hidden','true');
    });
    modal.addEventListener('click',(e)=>{ if(e.target===modal) modal.setAttribute('aria-hidden','true'); });

    form && form.addEventListener('submit', async (e)=>{
        e.preventDefault();
        formMsg.textContent='Submitting...';
        const data = new FormData(form);
        const payload = Object.fromEntries(data.entries());
        try{
            const res = await fetch('/api/register',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)});
            if(res.ok){
                formMsg.textContent='Thank you! Your request has been submitted.';
                form.reset();
            } else {
                const js = await res.json();
                formMsg.textContent = js?.error || 'Submission failed';
            }
        }catch(err){
            formMsg.textContent = 'Network error. Try again later.';
        }
    });
});
