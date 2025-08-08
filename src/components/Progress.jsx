import React from 'react'

function Progress({count,completed}) {
 const value= count==0? null:completed/count;
  return (
    <div className='progress'>
        <progress value={value}/>
    </div>
  )
}

export default Progress