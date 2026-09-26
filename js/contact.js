document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('lead-form');
  const prevButton = document.getElementById('prev-step');
  const nextButton = document.getElementById('next-step');
  const indicator = document.getElementById('step-indicator');
  const confirmationState = document.getElementById('confirmation-state');
  const steps = Array.from(document.querySelectorAll('.form-step'));
  const optionButtons = Array.from(document.querySelectorAll('.option-button'));

  let currentStep = 0;
  let leadData = {
    projectType: '',
    location: '',
    area: '',
    budget: '',
    timeline: '',
    name: '',
    email: '',
    phone: '',
    company: '',
    message: ''
  };

  const getStepValue = (field) => {
    if (field === 'location') {
      return `${document.getElementById('country')?.value || ''} ${document.getElementById('city')?.value || ''} ${document.getElementById('location')?.value || ''}`.trim();
    }

    const input = document.getElementById(field);
    if (input) return input.value.trim();
    return '';
  };

  const setError = (key, message) => {
    const errorNode = document.querySelector(`[data-error="${key}"]`);
    if (errorNode) {
      errorNode.textContent = message;
    }
  };

  const validateStep = () => {
    const step = steps[currentStep];
    const stepNumber = step.dataset.step;
    let valid = true;

    if (stepNumber === '1') {
      if (!leadData.projectType) {
        valid = false;
        setError('projectType', 'Please select the type of project you are planning.');
      } else {
        setError('projectType', '');
      }
    }

    if (stepNumber === '2') {
      const country = document.getElementById('country').value.trim();
      const city = document.getElementById('city').value.trim();
      const location = document.getElementById('location').value.trim();
      if (!country && !city && !location) {
        valid = false;
        setError('location', 'Please share a country, city or project location.');
      } else {
        setError('location', '');
      }
    }

    if (stepNumber === '3') {
      if (!leadData.area) {
        valid = false;
        setError('area', 'Please select the approximate project area.');
      } else {
        setError('area', '');
      }
    }

    if (stepNumber === '4') {
      if (!leadData.budget) {
        valid = false;
        setError('budget', 'Please select your budget range.');
      } else {
        setError('budget', '');
      }
    }

    if (stepNumber === '5') {
      if (!leadData.timeline) {
        valid = false;
        setError('timeline', 'Please select your preferred timeline.');
      } else {
        setError('timeline', '');
      }
    }

    if (stepNumber === '6') {
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const phone = document.getElementById('phone').value.trim();
      if (!name || !email || !phone) {
        valid = false;
        setError('contact', 'Please provide your name, email and phone number.');
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        valid = false;
        setError('contact', 'Please enter a valid email address.');
      } else {
        setError('contact', '');
      }
    }

    if (stepNumber === '7') {
      const message = document.getElementById('message').value.trim();
      if (!message || message.length < 20) {
        valid = false;
        setError('message', 'Please tell us more about the project, at least 20 characters.');
      } else {
        setError('message', '');
      }
    }

    return valid;
  };

  const updateStepState = () => {
    steps.forEach((step, index) => {
      step.classList.toggle('active', index === currentStep);
    });

    prevButton.style.visibility = currentStep === 0 ? 'hidden' : 'visible';
    nextButton.textContent = currentStep === steps.length - 1 ? 'Submit Project Inquiry' : 'Next';
    indicator.textContent = `${String(currentStep + 1).padStart(2, '0')} / ${String(steps.length).padStart(2, '0')}`;
  };

  const setSelectedOption = (field, value) => {
    const relatedButtons = document.querySelectorAll(`.option-button[data-field="${field}"]`);
    relatedButtons.forEach((button) => {
      const isSelected = button.dataset.value === value;
      button.classList.toggle('selected', isSelected);
      button.setAttribute('aria-pressed', String(isSelected));
    });
    leadData[field] = value;
  };

  optionButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const field = button.dataset.field;
      const value = button.dataset.value;
      setSelectedOption(field, value);
      document.querySelector(`[data-error="${field}"]`).textContent = '';
    });
  });

  prevButton.addEventListener('click', () => {
    if (currentStep > 0) {
      currentStep -= 1;
      updateStepState();
    }
  });

  nextButton.addEventListener('click', () => {
    if (!validateStep()) {
      return;
    }

    if (currentStep < steps.length - 1) {
      currentStep += 1;
      updateStepState();
      return;
    }

    const locationCountry = document.getElementById('country')?.value.trim() || '';
    const locationCity = document.getElementById('city')?.value.trim() || '';
    const locationDetail = document.getElementById('location')?.value.trim() || '';

    leadData.location = [locationCountry, locationCity, locationDetail].filter(Boolean).join(', ');
    leadData.name = document.getElementById('name').value.trim();
    leadData.email = document.getElementById('email').value.trim();
    leadData.phone = document.getElementById('phone').value.trim();
    leadData.company = document.getElementById('company').value.trim();
    leadData.message = document.getElementById('message').value.trim();

    // Future backend integration example:
    // fetch('/api/leads', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify(leadData)
    // });

    form.style.display = 'none';
    confirmationState.classList.add('active');
  });

  updateStepState();
});
