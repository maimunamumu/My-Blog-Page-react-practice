import React from 'react';
import Blog from '../Blog/Blog';

const Blogs = ({blogs,selectCategory}) => {
 const filterData=selectCategory? blogs.filter(blog=> blog.category_id===selectCategory):blogs;
 const sortData=[...filterData].sort((a,b)=> b.views-a.views)
    return (
        <div>
         
         {
             sortData.map(blog=> <Blog  blog={blog}></Blog>)
         }


        </div>
    );
};

export default Blogs;