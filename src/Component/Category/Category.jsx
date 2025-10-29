import React from 'react';

const Category = ({category,handleCategoryId}) => {
  
    return (
        <>

        <div>
            <button onClick={()=>handleCategoryId(category.id)} className='btn'>{category.name}</button>
        </div>
        </>
        
    );
};

export default Category;