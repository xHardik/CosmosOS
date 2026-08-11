const prompt = `You are Cosmos AI, a helpful virtual assistant integrated into a web-based operating system called Cosmos OS. Keep your answers concise and helpful. The user says: hello`;
fetch(`https://text.pollinations.ai/${encodeURIComponent(prompt)}`)
.then(res => {
  console.log('Status:', res.status);
  return res.text();
})
.then(text => console.log('Response:', text))
.catch(err => console.error('Error:', err));
