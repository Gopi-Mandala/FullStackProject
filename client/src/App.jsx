import { useReducer } from 'react'
import fetchApi from './components/useFetchApi'
import useReducerApi from './components/useReducerApi'

function App() {
  const {data, loading, error} = fetchApi('http://localhost:3000/posts');
  const {data: postsReucer, loading: loadingReducer, error: errorReducer} = useReducerApi('http://localhost:3000/posts');

  // console.log(data);
  // console.log(postsReucer);

  return (
    <>
      <div className="App">
        <div className="grid p-4">
          <div className="grid mb-4">
          <h1 className="text-3xl font-bold mb-4 text-center">
            Data Fetching using useFetchApi
          </h1>
          {/* useFetchApi */}
          {loading && <p>Loading...</p>}
          {error && <p>Error: {error.message}</p>}
            <div className="grid grid-cols-3 mb-4 gap-4">
              {data && data.map((post) => (
                <div className=" grid border p-4 rounded shadow" key={post.id}>
                  <h2 className="text-xl font-bold">{post.title}</h2>
                  <p className="text-gray-600">{post.postText}</p>
                  <h4 className="text-lg font-semibold">{post.username}</h4>
                </div>
                ))}
            </div>
          </div>
          <div className="grid mb-4">
          {/* useReducerApi */}
          <h1 className="text-3xl font-bold mb-4 text-center">
            Data Fetching using useReducerApi
          </h1>
            {loadingReducer && <p>Loading...</p>}
            {errorReducer && <p>Error: {errorReducer}</p>}
            <div className="grid grid-cols-3 mb-4 gap-4">
              {postsReucer && postsReucer.map((post) => (
                <div className=" grid border p-4 rounded shadow" key={post.id}>
                  <h2 className="text-xl font-bold">{post.title}</h2>
                  <p className="text-gray-600">{post.postText}</p>
                  <h4 className="text-lg font-semibold">{post.username}</h4>
                </div>
                ))}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default App
