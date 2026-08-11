fetch(`https://text.pollinations.ai/${encodeURIComponent('what is the capital of france')}`)
.then(res => res.text())
.then(text => console.log('Response:', text))
.catch(err => console.error('Error:', err));
