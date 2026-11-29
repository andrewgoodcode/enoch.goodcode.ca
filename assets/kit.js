/* Enoch Kit signup form (audit fix B22, B9).
   Blocklist is disposable and temporary addresses only. Privacy providers
   (ProtonMail, iCloud, Outlook, Hotmail, Gmail, Yahoo, and others) are no
   longer blocked. The Kit endpoint answers with an opaque no-cors response,
   so the confirmation message does not claim a confirmed signup. */
var FREE_EMAIL_DOMAINS = [
  '10minutemail.com',
  '10minutemail.net',
  'temp-mail.org',
  'tempmail.com',
  'guerrillamail.com',
  'guerrillamail.net',
  'guerrillamail.org',
  'sharklasers.com',
  'mailinator.com',
  'yopmail.com',
  'dispostable.com',
  'fakeinbox.com',
  'throwawaymail.com',
  'trashmail.com',
  'trashmail.net',
  'tempmail.net',
  'getnada.com',
  'mohmal.com',
  'emailondeck.com',
  'mytemp.email',
  'tempail.com',
  'tmpmail.org',
  'tmpmail.net',
  'maildrop.cc',
  'mailnesia.com',
  'mintemail.com',
  'mytrashmail.com',
  'spamgourmet.com',
  'mailexpire.com',
];

/* Audit fix B9: narrowed from 120 domains to disposable addresses only. */
(function() {
  document.querySelectorAll('.kit-custom-form').forEach(function(form) {
    var emailInput = form.querySelector('input[type="email"]');
    var submitBtn = form.querySelector('button[type="submit"]');
    var btnText = submitBtn.querySelector('.btn-text');
    var feedback = form.parentElement.querySelector('.kit-feedback');
    
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      var email = emailInput.value.trim();
      
      // Basic email validation
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showFeedback('Please enter a valid email address.', 'error');
        emailInput.focus();
        return;
      }

      // Block free email providers, require a company domain
      var domain = email.split('@')[1].toLowerCase();
      if (FREE_EMAIL_DOMAINS.indexOf(domain) !== -1) {
        showFeedbackHTML('That looks like a temporary email address. Please use a lasting email address, or write to <a href="mailto:enoch@goodcode.ca">enoch@goodcode.ca</a> instead.', 'error');
        emailInput.focus();
        return;
      }
      
      // Loading state
      submitBtn.disabled = true;
      submitBtn.classList.add('loading');
      btnText.textContent = 'Subscribing...';
      hideFeedback();
      
      var formData = new FormData();
      formData.append('email_address', email);
      
      fetch('https://app.kit.com/forms/10064828/subscriptions', {
        method: 'POST',
        body: formData,
        mode: 'no-cors'
      }).then(function() {
        /* Audit fix B9: the no-cors response is opaque, so this only means
           the request was sent. The message says so, it does not claim success. */
        form.style.display = 'none';
        showFeedback('Your request was sent. If the address is valid, a confirmation email follows.', 'success');
      }).catch(function() {
        submitBtn.disabled = false;
        submitBtn.classList.remove('loading');
        btnText.textContent = 'Sign up';
        showFeedback('Something went wrong. Please try again.', 'error');
      });
    });
    
    function showFeedback(msg, type) {
      feedback.textContent = msg;
      feedback.className = 'kit-feedback show ' + type;
    }
    function showFeedbackHTML(msg, type) {
      feedback.innerHTML = msg;
      feedback.className = 'kit-feedback show ' + type;
    }
    
    function hideFeedback() {
      feedback.className = 'kit-feedback';
    }
  });
})();
