  import { useState } from 'react'
      

  import Auth from './Auth';
  import './App.css'

  function Home() {
    const [title, setTitle] = useState("");
    const [author, setAuthor] = useState("");
    const [text, setText] = useState("");
    const [summary, setSummary] = useState("");
    const [type,setType] = useState("");
    const [prompt, setPrompt] = useState("");
    const [file, setFile] = useState(null);

    const options = ["1st", "2nd" , "3rd" , "4th"];

    return (
      
      <div className="min-h-screen bg-gradient-to-b from-slate-800 to-slate-900">
        <nav className="bg-slate-900/80 backdrop-blur-sm border-b border-slate-700">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <div className="flex items-center">
                <span className="text-2xl font-bold text-white font-roboto">
                  📚 BookByte
                </span>
              </div>
              <div className="flex items-center space-x-4">
                <a
                  href="/login"
                  className="text-slate-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium"
                >
                  Log In
                </a>
                <a
                  href="/signup"
                  className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition duration-200"
                >
                  Sign Up
                </a>
              </div>
            </div>
          </div>
        </nav>

        <div className="p-8">
          <div className="max-w-4xl mx-auto bg-slate-800 rounded-xl shadow-2xl p-10 border border-slate-700">
            <h1 className="text-5xl font-bold mb-8 text-white font-roboto">
              Transform Your Reading
            </h1>

            <div className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <input
                  type="text"
                  name="title"
                  placeholder="Book Title"
                  className="w-full p-4 bg-slate-900 border border-slate-700 rounded-lg text-white placeholder-slate-400"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />

                <input
                  type="text"
                  name="author"
                  placeholder="Author"
                  className="w-full p-4 bg-slate-900 border border-slate-700 rounded-lg text-white placeholder-slate-400"
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                />
              </div>

              <div className="p-6 h-800 bg-slate-900 rounded-lg border border-slate-700">
                <input
                  type="file"
                  accept=".pdf"
                  onChange={(e) => setFile(e.target.files[0])}
                  className="w-full p-2 text-white mb-4"
                />

                <textarea
                  name="text"
                  placeholder="Paste the text you want to summarize..."
                  className="w-full p-4 bg-slate-900 border border-slate-700 rounded-lg h-48 text-white placeholder-slate-400"
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                />
                <select   className="w-full p-4 my-2   bg-slate-900 border border-slate-700 rounded-lg h-15  text-white placeholder-slate-400"
                value={type} onChange={(e) => setType(e.target.value)} >

                <option value="" disabled>
                      Type of Summery
                </option>
                {options.map((op, index) => (
                    <option key={index} value={op}>
                        {op}
                        </option>
                        
                  ))}
                
                  
                </select>
                <div className = "text-white"> selected option : {type}</div>
                <textarea
                  name="prompt"
                  placeholder="Enter your prompt here."
                  className="w-full  p-4 bg-slate-900 border border-slate-700 rounded-lg h-15 text-white placeholder-slate-400"
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)} 
                />
              </div>

              <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-6 rounded-lg transition duration-200 shadow-lg">
                Generate Summary
              </button>

              {summary && (
                <div className="mt-8 p-8 bg-slate-900 rounded-lg border border-slate-700">
                  <h2 className="text-2xl font-bold mb-4 font-roboto text-white">
                    Summary
                  </h2>
                  <p className="text-slate-300 font-crimson-text leading-relaxed">
                    {summary}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    
    );
  }

  export default Home
