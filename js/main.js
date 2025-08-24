const quotes = [
    {quote: "Do not take life too seriously. You will not get out alive.", author: "Elbert Hubbard"},
    {quote: "In the middle of every difficulty lies opportunity.", author: "Albert Einstein"},
    {quote: "Success is not final, failure is not fatal: it is the courage to continue that counts.", author: "Winston Churchill"},
    {quote: "Happiness is not something ready made. It comes from your own actions.", author: "Dalai Lama"},
    {quote: "The best way to predict the future is to invent it.", author: "Alan Kay"},
    {quote: "Your time is limited, don’t waste it living someone else’s life.", author: "Steve Jobs"}
  ];
  function newQuote() {
    let randomIndex = Math.floor(Math.random() * quotes.length); 
    document.getElementById("quote").innerText = `"${quotes[randomIndex].quote}"`;
    document.getElementById("author").innerText = `-- ${quotes[randomIndex].author}`;
  }
    