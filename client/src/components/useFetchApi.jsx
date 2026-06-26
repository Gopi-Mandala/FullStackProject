import { useState, useEffect } from 'react'
import axios from 'axios';

const FetchApi = (url) => {
  const [data, setData] = useState();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  useEffect(() => {
    setLoading(true);
    axios.get(url)
      .then((response) => {
        setData(response.data);
        setLoading(false);
      })
      .catch((error) => {
        setError(error);
        setLoading(false);
      }).finally(() => {
        setLoading(false);
      });
  }, [url]);
  return{data, loading, error}
}
export default FetchApi;
