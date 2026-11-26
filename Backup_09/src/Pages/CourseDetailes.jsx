import React from 'react'
import { useParams } from 'react-router'

const CourseDetailes = () => {
  const params = useParams()
  console.log(params)
  return (
    <div className='h-150 text-3xl flex items-center justify-center'>CourseDetailes</div>
  )
}

export default CourseDetailes