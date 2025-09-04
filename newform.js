const users = [
      { firstName: "Ahmad", lastName: "Aliyev", email: "ahmad@email.com", password: "123456" },
      { firstName: "Madina", lastName: "Karimova", email: "madina@email.com", password: "password" },
      { firstName: "Bobur", lastName: "Rahimov", email: "bobur@email.com", password: "qwerty" }
    ]
    function showSuccessMessage(message, where = 'global'){
      const host = where === 'signup' ? document.getElementById('signupAlerts')
                 : where === 'login' ? document.getElementById('loginAlerts')
                 : document.getElementById('app');
      const el = document.createElement('div');
      el.className = 'alert success';
      el.textContent = message;
      host.prepend(el);
      setTimeout(()=> el.remove(), 3500);
    }
    function showErrorMessage(message, where = 'global'){
      const host = where === 'signup' ? document.getElementById('signupAlerts')
                 : where === 'login' ? document.getElementById('loginAlerts')
                 : document.getElementById('app');
      const el = document.createElement('div');
      el.className = 'alert error';
      el.textContent = message;
      host.prepend(el);
      setTimeout(()=> el.remove(), 4000);
    }

    function showLoading(button){
      button.classList.add('loading');
      button.disabled = true;
    }
    function hideLoading(button){
      button.classList.remove('loading');
      button.disabled = false;
    }

   
    function validateEmail(email){
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return emailPattern.test(String(email).toLowerCase());
    }
    function validateName(name){
      
      if(!name) return false;
      const trimmed = String(name).trim();
      if(trimmed.length < 2) return false;
      const namePattern = /^\p{L}[\p{L}\s'’-]*$/u; 
      return namePattern.test(trimmed);
    }
    function validatePassword(password){
      return String(password).length >= 6;
    }

    
    function setFieldError(inputEl, errorEl, message){
      inputEl.classList.add('error');
      errorEl.textContent = message;
      errorEl.style.display = 'block';
    }
    function clearFieldError(inputEl, errorEl){
      inputEl.classList.remove('error');
      errorEl.textContent = '';
      errorEl.style.display = 'none';
    }


    const signupForm = document.getElementById('signupForm');
    const loginForm = document.getElementById('loginForm');

    
    const firstNameEl = document.getElementById('firstName');
    const lastNameEl = document.getElementById('lastName');
    const signupEmailEl = document.getElementById('signupEmail');
    const signupPasswordEl = document.getElementById('signupPassword');
    const confirmPasswordEl = document.getElementById('confirmPassword');

    firstNameEl.addEventListener('input', function(){
      const err = document.getElementById('firstNameError');
      validateName(this.value) ? clearFieldError(this, err) : setFieldError(this, err, "Ism kamida 2 ta harf va faqat harflar bo'lishi kerak");
    });
    lastNameEl.addEventListener('input', function(){
      const err = document.getElementById('lastNameError');
      validateName(this.value) ? clearFieldError(this, err) : setFieldError(this, err, "Familiya kamida 2 ta harf bo'lsin");
    });
    signupEmailEl.addEventListener('input', function(){
      const err = document.getElementById('signupEmailError');
      validateEmail(this.value) ? clearFieldError(this, err) : setFieldError(this, err, 'Email formati noto\'g\'ri');
    });
    signupPasswordEl.addEventListener('input', function(){
      const err = document.getElementById('signupPasswordError');
      validatePassword(this.value) ? clearFieldError(this, err) : setFieldError(this, err, 'Parol kamida 6 ta belgidan iborat bo\'lsin');
    });
    confirmPasswordEl.addEventListener('input', function(){
      const err = document.getElementById('confirmPasswordError');
      (this.value === signupPasswordEl.value && this.value.length > 0) ? clearFieldError(this, err) : setFieldError(this, err, 'Parollar mos emas');
    });

 
    signupForm.addEventListener('submit', function(e){
      e.preventDefault();
      const btn = document.getElementById('signupBtn');
      showLoading(btn);

      const firstName = firstNameEl.value.trim();
      const lastName = lastNameEl.value.trim();
      const email = signupEmailEl.value.trim().toLowerCase();
      const password = signupPasswordEl.value;
      const confirmPassword = confirmPasswordEl.value;

     
      ['firstName','lastName','signupEmail','signupPassword','confirmPassword'].forEach(id=>{
        const input = document.getElementById(id);
        const err = document.getElementById(id + (id==='signupEmail'?'Error':'Error'));
        if(err) clearFieldError(input, err);
      });

      let valid = true;
      if(!validateName(firstName)){
        setFieldError(firstNameEl, document.getElementById('firstNameError'), "Ism kamida 2 ta harf bo'lsin");
        valid = false;
      }
      if(!validateName(lastName)){
        setFieldError(lastNameEl, document.getElementById('lastNameError'), "Familiya kamida 2 ta harf bo'lsin");
        valid = false;
      }
      if(!validateEmail(email)){
        setFieldError(signupEmailEl, document.getElementById('signupEmailError'), "Email formati noto'g'ri");
        valid = false;
      }
      if(!validatePassword(password)){
        setFieldError(signupPasswordEl, document.getElementById('signupPasswordError'), 'Parol kamida 6 ta belgidan iborat');
        valid = false;
      }
      if(password !== confirmPassword){
        setFieldError(confirmPasswordEl, document.getElementById('confirmPasswordError'), 'Parollar mos emas');
        valid = false;
      }

      
      setTimeout(()=>{
        if(!valid){ hideLoading(btn); return; }

        const exists = users.some(u => u.email.toLowerCase() === email);
        if(exists){
          setFieldError(signupEmailEl, document.getElementById('signupEmailError'), 'Bu email allaqachon ro\'yxatdan o\'tgan');
          showErrorMessage('Ushbu email band. Iltimos, boshqa email kiriting.', 'signup');
          hideLoading(btn);
          return;
        }

        
        users.push({ firstName, lastName, email, password });

      
        signupForm.reset();
        showSuccessMessage("Muvaffaqiyatli ro'yxatdan o'tdingiz! Endi kirishingiz mumkin.", 'signup');
        hideLoading(btn);
        
        document.getElementById('loginEmail').value = email;
      }, 800);
    });

  
    loginForm.addEventListener('submit', function(e){
      e.preventDefault();
      const btn = document.getElementById('loginBtn');
      showLoading(btn);

      const email = document.getElementById('loginEmail').value.trim().toLowerCase();
      const password = document.getElementById('loginPassword').value;

      
      clearFieldError(document.getElementById('loginEmail'), document.getElementById('loginEmailError'));
      clearFieldError(document.getElementById('loginPassword'), document.getElementById('loginPasswordError'));

      setTimeout(()=>{
      
        const user = users.find(u => u.email.toLowerCase() === email);
        if(!user){
          setFieldError(document.getElementById('loginEmail'), document.getElementById('loginEmailError'), 'Bunday email topilmadi');
          showErrorMessage('Email yoki parol noto\'g\'ri', 'login');
          hideLoading(btn);
          return;
        }
        
        if(user.password !== password){
          setFieldError(document.getElementById('loginPassword'), document.getElementById('loginPasswordError'), 'Parol noto\'g\'ri');
          showErrorMessage('Email yoki parol noto\'g\'ri', 'login');
          hideLoading(btn);
          return;
        }
     
        showSuccessMessage(`Xush kelibsiz, ${user.firstName}! Kirish muvaffaqiyatli.`, 'login');
        hideLoading(btn);
      }, 700);
    });

    
    async function signupAPI(userData){
      try{
        const res = await fetch('/api/signup',{
          method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(userData)
        });
        const data = await res.json();
        if(data.success){ showSuccessMessage("Muvaffaqiyatli ro'yxatdan o'tdingiz!", 'signup'); }
        else{ showErrorMessage(data.message || 'Xatolik yuz berdi', 'signup'); }
      }catch(err){ showErrorMessage('Server bilan bog\'lanishda xatolik', 'signup'); }
    }
    async function loginAPI(credentials){
      try{
        const res = await fetch('/api/login',{
          method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(credentials)
        });
        const data = await res.json();
        if(data.success){
         
          showSuccessMessage('Muvaffaqiyatli kirdingiz!', 'login');
        }else{
          showErrorMessage("Email yoki parol noto'g'ri", 'login');
        }
      }catch(err){ showErrorMessage('Server bilan bog\'lanishda xatolik', 'login'); }
    }

    document.getElementById('goLogin').addEventListener('click', ()=>{
      document.getElementById('loginTitle').scrollIntoView({behavior:'smooth', block:'start'});
    });
    document.getElementById('goSignup').addEventListener('click', ()=>{
      document.getElementById('signupTitle').scrollIntoView({behavior:'smooth', block:'start'});
    });
    console.log(users)
  
