fetch(`https://api.simsimi.net/v2/?text=hello&lc=en`)
.then(res => res.json())
.then(json => console.log('Response:', json))
.catch(err => console.error('Error:', err));
