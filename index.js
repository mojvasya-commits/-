const names = ['Alex Fox', 'Mila Night', 'Danylo Code', 'Sofia Storm', 'Max Shadow', 'Lina Pixel'];
    const avatars = ['🦊', '🐺', '🦁', '🐯', '🐼', '🦄', '🐲', '🐱'];

    function random(min, max) {
      return Math.floor(Math.random() * (max - min + 1)) + min;
    }

    function generateProfile() {
      // Ім'я та аватар
      document.getElementById('username').textContent = names[random(0, names.length - 1)];
      document.getElementById('avatar').textContent = avatars[random(0, avatars.length - 1)];

      // Статус
      const isOnline = Math.random() > 0.4;
      const statusEl = document.getElementById('status');
      const statusText = document.getElementById('status-text');
      
      if (isOnline) {
        statusEl.classList.remove('offline');
        statusText.textContent = 'Онлайн';
      } else {
        statusEl.classList.add('offline');
        statusText.textContent = 'Був(ла) ' + random(1, 59) + ' хв тому';
      }

      // Статистика
      document.getElementById('stat-posts').textContent = random(12, 487);
      document.getElementById('stat-followers').textContent = random(80, 12500).toLocaleString('uk-UA');
      document.getElementById('stat-likes').textContent = random(340, 89000).toLocaleString('uk-UA');
      document.getElementById('stat-friends').textContent = random(18, 320);

      // Рівень і прогрес
      const level = random(3, 48);
      const xp = random(10, 95);
      document.getElementById('level').textContent = level;
      document.getElementById('xp-text').textContent = `${xp * 10} / 1000 XP`;
      document.getElementById('progress').style.width = xp + '%';
    }

    function openModal() {
      generateProfile();
      document.getElementById('modal').classList.add('active');
    }

    function closeModal() {
      document.getElementById('modal').classList.remove('active');
    }

    // Закриття по кліку на фон
    document.getElementById('modal').addEventListener('click', function(e) {
      if (e.target === this) closeModal();
    });

    // Закриття по Escape
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') closeModal();
    });