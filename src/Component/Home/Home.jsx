import React, {  useEffect, useState } from 'react';
import Blogs from '../Blogs/Blogs';
import Categories from '../Categories/Categories';
import CategoryCard from '../Category/CategoryCard/CategoryCard';

const Home = () => {
    const [blogs,setBlogs]=useState([]);
    const[categories,setCategories]=useState([]);
    const [selectCategory,setSelectCategory]=useState();
   useEffect(()=>{
     fetch("blogs.json")
        .then(res=>res.json())
        .then(data=>setBlogs(data));
   },[]);
   useEffect(()=>{
    fetch("category.json")
    .then(res =>res.json())
    .then(data=>setCategories(data))
   },[]);

  const handleCategoryId=(id)=>{
    setSelectCategory(id);
  }

    return (
        <div className='grid grid-cols-12 gap-2 mt-5'>
            <div className=' col-span-8 px-4 py-2'>
               <Blogs selectCategory={selectCategory} blogs={blogs} ></Blogs></div>
            <div className=' col-span-4 px-4 py-2'>
                <Categories categories={categories} handleCategoryId={handleCategoryId}  blogs={blogs}></Categories>
                     <CategoryCard blogs={blogs} selectCategory={selectCategory}></CategoryCard>
            
            </div>
        </div>
    );
};

export default Home;