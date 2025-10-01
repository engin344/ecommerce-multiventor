import React from 'react';

const Search = ({setParPage, setSearchValue, searchValue}) => {
    return (
            <div className='flex justify-between items-center flex-wrap gap-2'>
            <select onChange={(e) => setParPage(parseInt(e.target.value))}
        className='px-4 py-2 hover:border-orange-500 outline-none bg-[#c4772e] border border-orange-700 rounded-md text-[#d0d2d6]'>
              <option value="5">5</option>
              <option value="10">10</option>
              <option value="20">20</option>
            </select>
      <input onChange={(e) => setSearchValue(e.target.value)} value={searchValue}
        className='px-4 py-2 focus:border-orange-500 outline-none bg-[#c4772e] border border-orange-700 rounded-md text-[#d0d2d6]'
        type="text"
        placeholder='Search...'/>
    </div>
    );
};

export default Search;