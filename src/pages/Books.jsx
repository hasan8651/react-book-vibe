import React, { Suspense, useEffect, useState } from 'react';
import Book from './Book';


const Books = () => {

  const [books, setBooks] = useState([]);



  useEffect(() => {
    fetch("/booksData.json")
      .then(res => res.json())
      .then(data => setBooks(data));
  }, []);



    return (
        <div className="space-y-10">



      <section>
        <h2 className="text-2xl font-bold mb-4">Books</h2>

<div className='grid grid-cols-3 gap-6'>
    

        <Suspense fallback={<span> Loading....</span>}>

{
    books.map(book => <Book key={book.bookId} book={book}></Book>)
}

    {/* <Book books={books}></Book>         */}
        </Suspense>

</div>

        {/* <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {books.map((b) => (
            <BookCard key={b.bookId} book={b} />
          ))}
        </div> */}
      </section>
    </div>
    );
};

export default Books;