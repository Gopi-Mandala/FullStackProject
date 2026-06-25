import { useEffect, useState } from 'react'
import axios from 'axios'
import { FetchApi } from './components/fetchApi';

function App() {
  const [posts, setPosts] = useState([])
  useEffect(() => {
    try {
        const response = axios.get('http://localhost:3000/posts').then((response) => {  
        console.log(response.data)
        setPosts(response.data)
      })
    } catch (error) {
      console.error('Error fetching data:', error)
    }
  }, []);

  return (
    <>
      <div className="App">
        <div className="grid p-4">
          <h1 className="text-3xl font-bold mb-4 text-center">
            Posts
          </h1>
          <div className="grid grid-cols-3 gap-4">
            {posts.map((post) => (
              <div key={post.id} className="border p-4 rounded">
                <h2 className="text-xl font-semibold">{post.title}</h2>
                <p>{post.postText}</p>
              </div>
            ))}
          </div>
        </div>
          <FetchApi />
      </div>
    </>
  )
}

export default App
