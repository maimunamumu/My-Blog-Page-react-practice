import React from 'react';
import Category from '../Category/Category';



const Categories = ({categories,handleCategoryId}) => {
    console.log(categories);
    
    return (
       <>
        <div className='flex flex-wrap gap-3'>

           {
            categories.map(category=> <Category category={category} handleCategoryId={handleCategoryId} ></Category>)
           }

          
        </div>
       
     
       

       </>

    );
};

export default Categories;