import React, { createContext, useEffect, useState } from 'react'
export const recipecontext = createContext(null)

const RecipeContext = ({children}) => {
    const [data, setData] = useState([])
    useEffect(()=>{
        setData(JSON.parse(localStorage.getItem("recipes"))||[])
    },[])
  return (
    <div>
        <recipecontext.Provider value={{data,setData}}>
            {children}
        </recipecontext.Provider>
        
    </div>
  )
}

export default RecipeContext
