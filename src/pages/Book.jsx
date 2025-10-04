import React from 'react';
import { Link } from 'react-router-dom';

const Book = ({book}) => {
    
    
const {tags, bookId,bookName,author,image,review,totalPages,rating,category,publisher,yearOfPublishing} = book

        // "Fiction",
        // "Romance"
const [a,b] = tags

    return (
        <div>
            {/* <img className='w-50 h-50' src={image} alt="" />
            
            <p>hello book Total : {}</p>
            <p>ID: {bookId}</p>
            <p>Name: {bookName}</p>
            <p>Author: {author}</p>
            <p>Rating: {rating}</p>
            <p>Category: {category}</p>
            <p>Publisher: {publisher}</p>
            <p>Year: {yearOfPublishing}</p>
            <p>Review: {review}</p>
            <p>Total Pages: {totalPages}</p>
            <p>tag: {tags}</p> */}


<div className="card bg-base-100 w-full  shadow-sm">

          <Link
        to={`/books/${bookId}`}
      >

  <figure className='bg-amber-100'>
    <img className='w-full h-70 p-4 object-contain'
      src={image}
      alt="Shoes" />
  </figure>
      </Link>

  <div className="card-body">

<div className='flex justify-between items-center '>
      <h2 className="card-title h-10">
      {bookName}
      
    </h2>
    <div className="badge badge-secondary">{category}</div>

</div>

    <p>By: {author}</p>
    <div className="card-actions justify-between border-t-2 border-dashed">

      <div className="mt-4 badge badge-outline">☆ {rating}</div>
      <div className="mt-4 badge badge-outline">{a}</div>
      <div className="mt-4 badge badge-outline">{b}</div>
    </div>
    


  </div>
</div>

            
        </div>
    );
};

export default Book;