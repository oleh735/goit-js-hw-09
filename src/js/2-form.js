const form = document.querySelector('.feedback-form');
const formInput = document.querySelector('input');
const formTextarea = document.querySelector('textarea');

const formState = { email: '', message: '' };

const savedState = localStorage.getItem('feedback-form-state');
if (savedState) {
  const parsedSavings = JSON.parse(savedState);
  formState.email = parsedSavings.email || '';
  formState.message = parsedSavings.message || '';
  formInput.value = formState.email;
  formTextarea.value = formState.message;
}

form.addEventListener('input', event => {
  formState[event.target.name] = event.target.value.trim();
  localStorage.setItem('feedback-form-state', JSON.stringify(formState));
});

form.addEventListener('submit', event => {
  event.preventDefault();
  if (!formState.email.trim() || !formState.message.trim()) {
    alert('Fill please all fields');
    return;
  }
  console.log(formState);
  localStorage.removeItem('feedback-form-state');
  formState.email = '';
  formState.message = '';
  form.reset();
});
