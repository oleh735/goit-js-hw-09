const form = document.querySelector('.feedback-form');
const formInput = document.querySelector('input');
const formTextarea = document.querySelector('textarea');

const formData = { email: '', message: '' };

const savedState = localStorage.getItem('feedback-form-state');
if (savedState) {
  const parsedSavings = JSON.parse(savedState);
  formData.email = parsedSavings.email || '';
  formData.message = parsedSavings.message || '';
  formInput.value = formData.email;
  formTextarea.value = formData.message;
}

form.addEventListener('input', event => {
  formData[event.target.name] = event.target.value.trim();
  localStorage.setItem('feedback-form-state', JSON.stringify(formData));
});

form.addEventListener('submit', event => {
  event.preventDefault();
  if (!formData.email.trim() || !formData.message.trim()) {
    alert('Fill please all fields');
    return;
  }
  console.log(formData);
  localStorage.removeItem('feedback-form-state');
  formData.email = '';
  formData.message = '';
  form.reset();
});
