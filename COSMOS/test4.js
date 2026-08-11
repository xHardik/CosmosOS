fetch(`https://api.popcat.xyz/chatbot?msg=hello&owner=Cosmos&botname=CosmosAI`)
.then(res => {
  console.log('Status:', res.status);
  return res.json();
})
.then(json => console.log('Response:', json))
.catch(err => console.error('Error:', err));
