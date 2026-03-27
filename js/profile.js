const urlParams = new URLSearchParams(window.location.search);
const userId = urlParams.get('id');
const username = urlParams.get('username');

const card = document.getElementById('card-user');

card.innerHTML = '<div>Загрузка пользователя...</div>'

const usernameSpan = document.getElementById('username_display');
                    if (usernameSpan){
                        usernameSpan.textContent = `${username}`;
                    }

fetch(`https://jsonplaceholder.typicode.com/users/${userId}`)
    .then (response => {
        if(!response.ok){
            throw new Error('Пользователь не найден');
        }
        return response.json();})
    .then(user => {
        card.innerHTML = '';
        const nameParts = (user.name).split(' ');
        const initials = nameParts.map(part=>part[0]).join('');

        card.innerHTML =
        `
            <div class="profile-card">
                <div class="left-side">
                    <div class="avatar">${initials}</div>
                    <h3>${user.username}</h3>
                    <div class="profile-field">
                        <span class="field-value">${user.name}</span>
                    </div>
                    
                    <div class="profile-field">
                        <span class="field-value">${user.email}</span>
                    </div>
                </div>
                <div class="right-side">
                    <h2>About</h2>                    
                    <div class="profile-field">
                        <span class="field-label">Phone:</span>
                        <span class="field-value">${user.phone}</span>
                    </div>
                    
                    <div class="profile-field">
                        <span class="field-label">Website:</span>
                        <a href="https://${user.website}" target="_blank" class="field-value">${user.website}</a>
                    </div>
                    
                    <div class="profile-field">
                        <span class="field-label">Company:</span>
                        <span class="field-value">${user.company.name}</span>
                    </div>
                </div>
                
            </div>
        `
    })

    .catch(error => {
        card.innerHTML = '<div>Ошибка</div>'
        console.error(error)
    })
