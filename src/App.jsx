import { useState, useEffect } from 'react';
import './App.css';

// Header Component
const Header = () => (
  <header className="bg-blue-500 text-white text-center p-12">
    <img src="https://img.freepik.com/free-vector/vertical-cancer-awareness-banner-with-blue-ribbon_32550-114.jpg?w=1480" alt="Cancer Awareness Ribbon" className="w-full h-84 object-cover mb-8 mt-0" />
    <h1 className="text-4xl font-bold mb-4">Cancer Awareness & Support</h1>
    <p className="text-xl">
      Join us in the fight against cancer. Your support can make a difference.
    </p>
  </header>
);

// Contact Form Component
const ContactForm = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Backend is not required, so we'll just log the form data
    console.log('Form submitted:', form);
    alert('Thank you for your message!');
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <section className="p-8 bg-gray-100">
      <div className="max-w-2xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-8">Contact Us</h2>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="name" className="block text-lg font-medium text-gray-700">Name</label>
            <input
              type="text"
              name="name"
              id="name"
              value={form.name}
              onChange={handleChange}
              className="mt-1 block w-full p-3 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
              required
            />
          </div>
          <div>
            <label htmlFor="email" className="block text-lg font-medium text-gray-700">Email</label>
            <input
              type="email"
              name="email"
              id="email"
              value={form.email}
              onChange={handleChange}
              className="mt-1 block w-full p-3 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
              required
            />
          </div>
          <div>
            <label htmlFor="message" className="block text-lg font-medium text-gray-700">Message</label>
            <textarea
              name="message"
              id="message"
              rows="4"
              value={form.message}
              onChange={handleChange}
              className="mt-1 block w-full p-3 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
              required
            ></textarea>
          </div>
          <div>
            <button
              type="submit"
              className="w-full py-3 px-6 border border-transparent rounded-md shadow-sm text-lg font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              Send Message
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

// Quotes Component
const Quotes = () => {
  const [quote, setQuote] = useState({ text: '', author: '' });

  useEffect(() => {
    const fetchQuote = async () => {
      try {
        const response = await fetch("https://api.quotable.io/random")
        const data = await response.json();
        setQuote({ text: data.content, author: data.author });
      } catch (error) {
        console.error("Failed to fetch quote:", error);
      }
    };

    fetchQuote();
  }, []);

  return (
    <section className="p-8 bg-blue-50 text-center">
      <h2 className="text-3xl font-bold mb-4">Inspirational Quote</h2>
      {quote.text ? (
        <blockquote className="text-xl italic">
          "{quote.text}"
          <footer className="mt-4 text-lg font-medium">- {quote.author}</footer>
        </blockquote>
      ) : (
        <p>Loading quote...</p>
      )}
    </section>
  );
};


function App() {
  return (
    <>
      <Header />
      <main>
        <Quotes />
        <ContactForm />
      </main>
      <footer className="bg-gray-800 text-white text-center p-4">
        <p>&copy; 2025 Cancer Awareness & Support. All rights reserved.</p>
      </footer>
    </>
  );
}

export default App;
