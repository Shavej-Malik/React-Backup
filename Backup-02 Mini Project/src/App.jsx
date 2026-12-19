import React from 'react'
import { useState } from 'react'
import Card from "./Component/Card"
const App = () => {

  // const [like, setlike] = useState()
  const [postData, setpostData] = useState([
    {
      id:1,
      img:"https://i.pinimg.com/736x/e0/fe/32/e0fe327315845f93836a76f3099d539c.jpg",
      name:"Obey Roy",
      desc:"I am a Software Engineer",
      likeCount:0,
    },
    {
      id:2,
      img:"https://i.pinimg.com/736x/ab/1d/56/ab1d567ddbe090fbc8b4bc02b949f75d.jpg",
      name:"Monu Yadav",
      desc:"I am a Golgappa Maker",
      likeCount:0,
    },
  ])

  const like = (id)=>{// id coming from Card when click on Like button
    // console.log(id)
    setpostData((prev)=> prev.map((item)=> item.id === id ? {...item, likeCount:item.likeCount+1} : item))
  }
  const dislike = (id)=>{// id coming from Card when click on Dislike button
    // console.log(id)
    setpostData((prev)=> prev.map((item)=> item.id === id && item.likeCount>0 ? {...item, likeCount:item.likeCount-1} : item))
  }
  return (
    <div className='p-5'>
      <Card postData={postData} like={like} dislike={dislike} />
    </div>
  )
}

export default App