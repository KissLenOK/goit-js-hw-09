const STORAGE_KEY = 'feedback-form-state';

const formState = {
  email: '',
  message: '',
};

const form = document.querySelector('.feedback-form');

loadStarage(STORAGE_KEY);

form.addEventListener('input', e => {
  const { name, value } = e.target;
  formState[name] = value.trim();

  localStorage.setItem(STORAGE_KEY, JSON.stringify(formState));
});

form.addEventListener('submit', onSubmit);
function onSubmit(e) {
  e.preventDefault();

  const formData = new FormData(e.target);
  const email = formData.get('email');
  const message = formData.get('message');

  if (email === '' || message === '') {
    alert('Fill please all fields');
  } else {
    console.log(formState);
    formState.email = '';
    formState.message = '';
    localStorage.removeItem(STORAGE_KEY);
    e.target.reset();
  }
}

function loadStarage(key) {
  const loadData = localStorage.getItem(key);
  if (!loadData) {
    return;
  }

  try {
    const savedData = JSON.parse(loadData);
    form.email.value = savedData.email || '';
    form.message.value = savedData.message || '';
    formState.email = savedData.email;
    formState.message = savedData.message;
    return savedData;
  } catch (error) {
    console.log('Не валідні дані\n', error);
  }
}
