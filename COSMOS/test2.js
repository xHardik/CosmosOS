fetch('https://text.pollinations.ai/hello')
.then(res => {
  console.log('Status:', res.status);
  return res.text();
})
.then(text => console.log('Response:', text))
.catch(err => console.error('Error:', err));
