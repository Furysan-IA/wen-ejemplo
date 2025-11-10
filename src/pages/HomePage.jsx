import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import { books } from '../data';

const HomePage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', ...new Set(books.map((book) => book.category))];

  const filteredBooks = books.filter((book) => {
    const matchesCategory = selectedCategory === 'All' || book.category === selectedCategory;
    const matchesSearch = book.title.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col bg-slate-50 group/design-root overflow-x-hidden" style={{ fontFamily: 'Inter, "Noto Sans", sans-serif' }}>
      <Header />
      <div className="px-4 sm:px-8 md:px-20 lg:px-40 flex flex-1 justify-center py-5">
        <div className="layout-content-container flex flex-col max-w-[960px] flex-1">
          <div className="px-4 py-3">
            <label className="flex flex-col min-w-40 h-12 w-full">
              <div className="flex w-full flex-1 items-stretch rounded-lg h-full">
                <div className="text-[#4c739a] flex border-none bg-[#e7edf3] items-center justify-center pl-4 rounded-l-lg border-r-0">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" fill="currentColor" viewBox="0 0 256 256">
                    <path d="M229.66,218.34l-50.07-50.06a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z"></path>
                  </svg>
                </div>
                <input
                  placeholder="Search for books, authors, or genres"
                  className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-[#0d141b] focus:outline-0 focus:ring-0 border-none bg-[#e7edf3] focus:border-none h-full placeholder:text-[#4c739a] px-4 rounded-l-none border-l-0 pl-2 text-base font-normal leading-normal"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </label>
          </div>
          <div className="flex gap-3 p-3 flex-wrap pr-4">
            {categories.map((category) => (
              <button
                key={category}
                className={`flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-lg px-4 ${selectedCategory === category ? 'bg-blue-500 text-white' : 'bg-[#e7edf3]'}`}
                onClick={() => setSelectedCategory(category)}
              >
                <p className="text-sm font-medium leading-normal">{category}</p>
              </button>
            ))}
          </div>
          <h2 className="text-[#0d141b] text-[22px] font-bold leading-tight tracking-[-0.015em] px-4 pb-3 pt-5">Featured Books</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 p-4">
            {filteredBooks.map((book) => (
              <Link to={`/product/${book.id}`} key={book.id} className="flex flex-col gap-3 pb-3">
                <div
                  className="w-full bg-center bg-no-repeat aspect-[3/4] bg-cover rounded-lg"
                  style={{ backgroundImage: `url("${book.image}")` }}
                ></div>
                <div>
                  <p className="text-[#0d141b] text-base font-medium leading-normal">{book.title}</p>
                  <p className="text-[#4c739a] text-sm font-normal leading-normal">{book.author}</p>
                </div>
              </Link>
            ))}
          </div>
          <div className="flex items-center justify-center p-4">
            {/* Pagination can be added here */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
