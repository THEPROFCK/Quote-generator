import  "./App.css"
import { useState, useEffect } from "react";

const quotes = [
  {quote:"If you look at what you have in life, you’ll always have more. If you look at what you don’t have in life, you’ll never have enough.", 
   author: "Oprah Winfrey"
  },
  {quote:"Life is what happens when you're busy making other plans.", 
   author: "Steve Jobs"
  },
  {quote:"The only way to do great work is to love what you do.", 
   author: "John Lenon"
  },
  {quote:"You miss 100% of the shots you don't take.", 
   author: "Albert Einstein"
  },
  {quote:"In the middle of difficulty lies opportunity", 
   author: "Wayne Gretzky"
  },

]

const App = () => {

const [current, setCurrent] = useState({ quote: '', author: '' });

const getRandomQuote = () => {
    const rand = quotes[Math.floor(Math.random() * quotes.length)];
    setCurrent(rand);
  };

   useEffect(() => {
    getRandomQuote(); // Load a quote on mount
  }, []);


  return (
    <>
    <div className="container">
      <div className="quote">
        <h1 className="main">"{current.quote}"</h1>
        <div className="author">
        <span>-{current.author}</span> 
      </div>
      </div>
      
      <div className="buttons">
        <div className="socials">
          <button className="btn-quote">Twitter</button>
          <button className="btn-quote">Instagram</button>
        </div>
        
        <div className="generator">
          <button className="btn-quote" onClick={getRandomQuote}>New quote</button>
        </div>
      </div>
    </div>
    </>
  )
}

export default App
