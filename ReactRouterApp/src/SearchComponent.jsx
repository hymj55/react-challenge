import { useSearchParams } from 'react-router-dom';
import { useState } from 'react';

    function SearchComponent() {
    const [searchParams, setSearchParams] = useSearchParams();
    const [inputValue, setInputValue] = useState(searchParams.get('q') || '');

    const updateQuery = () => {
        setSearchParams({ q: inputValue });
    };

    return (
        <div>
        <h1>Current Query: {searchParams.get('q') || 'None'}</h1>
        <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Enter query"
        />
        <button onClick={updateQuery}>Update Query</button>
        </div>
    );
    }

    export default SearchComponent;