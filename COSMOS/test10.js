fetch('https://en.wikipedia.org/api/rest_v1/page/summary/France')
.then(res => res.json())
.then(data => console.log('Wiki:', data.extract))
.catch(console.error);
