import React, { use } from 'react';
import { NavLink } from 'react-router';
const categoriesPromise = fetch('/public/categories.json').then(res => res.json())
const Categories = () => {
    const categories = use(categoriesPromise)
    return (
        <div>
            <h1 className='font-bold text-center'>All Categories{categories.length}</h1>
            <div className='grid grid-cols-1 gap-2 mt-3'>
                {
                    categories.map(category => (
                        <NavLink to={`/category/${category.id}`}
                         className={'btn bg-white border-0 hover:bg-base-300 font-semibold text-gray-500'}
                        key={category.id}
                        >{category.name}</NavLink>
                    ))
                }
            </div>
        </div>
    );
};

export default Categories;