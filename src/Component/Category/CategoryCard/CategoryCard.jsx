import React from 'react';

const CategoryCard = ({blogs,selectCategory}) => {
    const filterBlogs=selectCategory?blogs.filter(blog=> blog.category_id=== selectCategory):blogs;

    

  
   
   
    return (
        <div className='mt-4'>
        {
            filterBlogs.map(blog=>(<div className='mb-2 border flex items-center gap-3 px-2 py-1 border-gray-200 rounded-md'>
                   
                
                    <img className='w-24  rounded-md ' src={blog.image} alt="" />
                    <div>
                        <p className='text-sm mt-2'>{blog.title}</p>
                      <p className='text-xs mb-1'>{blog.short_description}</p>
                        <div>
            {/* Open the modal using document.getElementById('ID').showModal() method */}
<button className="text-xs border px-2 py-0.5 rounded-md bg-[#5C84FA]  text-white" onClick={()=>document.getElementById(`modal_${blog.id}`).showModal()}>Read more</button>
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
              

                </div>))
        }
        </div>
    );
};

export default CategoryCard;