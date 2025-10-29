import React from 'react';

const Blog = ({blog}) => {

    
   
    return (
        <div className="border border-gray-200 rounded-md mb-8 mx-3">
      <div className="card flex lg:flex-row items-center flex-col py-2 lg:py-0 card-side bg-base-100 shadow-sm">
        <img
          className="w-64 rounded-md h-64 content-center"
          src={blog.image}
          alt="Blog"
        />
        <div className="px-4 my-6 flex flex-col justify-between lg:gap-4">
          <h2 className="card-title text-xl">{blog.title}</h2>
          <div className="flex gap-6 text-gray-500 text-sm">
            <p>{blog.author}</p>
            <p>{blog.date}</p>
          </div>
          <p className="text-gray-500">{blog.short_description}</p>
          <div className="flex items-center justify-between mt-3">
            <div className="flex gap-4 items-center text-xs text-gray-500">
              <p>Read Time {blog.read_time} Minutes</p>
              <p>Total Views {blog.views}</p>
            </div>
         <div>
            {/* Open the modal using document.getElementById('ID').showModal() method */}
<button className="btn  bg-[#FB5875] text-white" onClick={()=>document.getElementById(`modal_${blog.id}`).showModal()}>Read more</button>
<dialog id={`modal_${blog.id}`} className="modal">
  <div className="modal-box max-w-5xl">
     <div className="card flex lg:flex-row items-center flex-col py-2 lg:py-0 card-side  ">
        <img
          className="w-64 rounded-md h-64 content-center"
          src={blog.image}
          alt="Blog"
        />
        <div className="px-4 my-6 flex flex-col justify-between lg:gap-4">
          <h2 className="card-title text-xl">{blog.title}</h2>
          <div className="flex gap-6 text-gray-500 text-sm">
            <p>{blog.author}</p>
            <p>{blog.date}</p>
          </div>
          <p className="text-gray-500">{blog.long_description}</p>
          <div className="flex items-center justify-between mt-3">
            <div className="flex gap-4 items-center text-xs text-gray-500">
              <p>Read Time {blog.read_time} Minutes</p>
              <p>Total Views {blog.views}</p>
            </div>
     

          </div>
        </div>
      </div>
    <div className="modal-action">
      <form method="dialog">
        {/* if there is a button in form, it will close the modal */}
        <button className="btn">Close</button>
      </form>
    </div>
  </div>
</dialog>
         </div>

          </div>
        </div>
      </div>
    </div>
    );
};

export default Blog;