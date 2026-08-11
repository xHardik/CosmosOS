fetch(`https://text.pollinations.ai/${encodeURIComponent('reply as an AI assistant named Cosmos. hello')}`)
.then(res => res.text())
.then(text => console.log('Response:', text))
.catch(err => console.error('Error:', err));
