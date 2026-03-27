const container = document.getElementById('cards_container');

container.innerHTML = '<div style="text-align: center; padding: 40px;">Загрузка пользователей...</div>';

fetch('https://jsonplaceholder.typicode.com/users')
        .then(response => {
            if (!response.ok) {
                throw new Error('Ошибка загрузки');
            }
            return response.json();})
        
        .then(users=> {

            container.innerHTML = '';

            users.forEach(user => {

                const card = document.createElement('div');
                card.className = 'user_card';
                const nameParts = (user.name).split(' ');
                const initials = nameParts.map(part=>part[0]).join('');

                card.innerHTML = 
                    `
                    <h2 class="avatar">${initials}</h2>
                    <h3 class="username">${user.username}</h3>
                    <p>${user.name}</p>
                    <p>${user.company.name}</p>
                    <button class="profile_btn" data-id="${user.id}" data-username="${user.username}">Открыть профиль</button>
                    `
                ;

                container.appendChild(card)

            });

            document.querySelectorAll('.profile_btn')
            .forEach(button=>{
                button.addEventListener('click', () => {

                    const userId = button.getAttribute('data-id');
                    const username = button.getAttribute('data-username');

                    window.location.href = `profile.html?id=${userId}&username=${username}`;
                });
            });
        })

        .catch(error =>{
            container.innerHTML = '<p>Ошибка</p>';
            console.error('Ошибка: ', error);
        })
        
    