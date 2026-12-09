(function () {
  const form = document.getElementById('registration-form');
  const alertBox = document.getElementById('form-alert');
  const clearBtn = document.getElementById('clearBtn');

  const requiredText = ['firstName', 'lastName', 'email', 'phone', 'country'];

  function setError(id, message) {
    const el = document.getElementById(id + '-error');
    if (el) el.textContent = message || '';
  }

  function clearErrors() {
    requiredText.forEach((id) => setError(id, ''));
    setError('gender', '');
    setError('terms', '');
    alertBox.hidden = true;
    alertBox.textContent = '';
    alertBox.classList.remove('ok');
  }

  function showAlert(message, ok) {
    alertBox.hidden = false;
    alertBox.textContent = message;
    alertBox.classList.toggle('ok', Boolean(ok));
  }

  function validate() {
    clearErrors();
    let ok = true;

    const firstName = form.firstName.value.trim();
    const lastName = form.lastName.value.trim();
    const email = form.email.value.trim();
    const phone = form.phone.value.trim();
    const country = form.country.value;
    const gender = form.querySelector('input[name="gender"]:checked');
    const terms = form.terms.checked;

    if (!firstName) {
      setError('firstName', 'First name is required');
      ok = false;
    }
    if (!lastName) {
      setError('lastName', 'Last name is required');
      ok = false;
    }
    if (!email) {
      setError('email', 'Email is required');
      ok = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('email', 'Enter a valid email');
      ok = false;
    }
    if (!phone) {
      setError('phone', 'Phone is required');
      ok = false;
    } else if (!/^\d{10}$/.test(phone)) {
      setError('phone', 'Phone must be exactly 10 digits');
      ok = false;
    }
    if (!country) {
      setError('country', 'Select a country');
      ok = false;
    }
    if (!gender) {
      setError('gender', 'Select a gender');
      ok = false;
    }
    if (!terms) {
      setError('terms', 'You must accept the terms');
      ok = false;
    }

    return ok;
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    if (!validate()) {
      showAlert('Please fix the highlighted fields.');
      return;
    }

    const gender = form.querySelector('input[name="gender"]:checked').value;
    const params = new URLSearchParams({
      firstName: form.firstName.value.trim(),
      lastName: form.lastName.value.trim(),
      email: form.email.value.trim(),
      phone: form.phone.value.trim(),
      country: form.country.value,
      gender: gender,
    });

    showAlert('Registration successful. Redirecting…', true);
    window.location.href = 'success.html?' + params.toString();
  });

  clearBtn.addEventListener('click', function () {
    form.reset();
    clearErrors();
  });
})();
