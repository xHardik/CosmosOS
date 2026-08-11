fetch(`https://api.kastg.xyz/api/ai/chatgpt?prompt=hello`)
.then(res => res.json())
.then(json => console.log('Response:', json))
.catch(err => console.error('Error:', err));
