import { useState, useEffect } from 'react';

const useFetch=(url)=>{
      const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
     useEffect(() => {
            fetch(url)
              .then(response => {
                if(!response.ok){
                    throw Error('Could not fetch the data for that resource');
                }
                return response.json()})
                .then((data) => {
                    setData(data)
                    setLoading(false);
                })
                .catch(err=>{
                    setError(err.message);
                    setLoading(false);
                })
        })
        return {data, loading, error};
}
export default useFetch;