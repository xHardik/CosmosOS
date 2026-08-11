fetch(`https://api.duckduckgo.com/?q=${encodeURIComponent('what is the capital of france')}&format=json`)
.then(res => res.json())
.then(json => console.log('Response:', json.AbstractText || json.RelatedTopics[0]?.Text || 'No answer'))
.catch(err => console.error('Error:', err));
