'use client';

import { selectSearchValue, setSearch }
 from "../lib/features/searchSlice";
import { useAppDispatch, useAppSelector } from "@/lib/hooks";

function Search() {

  const searchValue = useAppSelector(selectSearchValue);
  const dispatch = useAppDispatch();

  return (
    <input
      id='search-text-input'
      type="text"
      value={searchValue}
      onChange={e => { dispatch(setSearch(e.target.value)) }}
      placeholder="Search"
    />
  );

}

export default Search;
