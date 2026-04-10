import React from 'react'
import { Bookmark } from 'lucide-react'

const Card = ({ brandlogo, name, datePosted, post, tag1, tag2, pay, location }) => {
  return (
    <div className="card">

      {/* TOP */}
      <div className='top'>
        <img src={brandlogo} alt={name} />
        <button>
          Save <Bookmark size={14}/>
        </button>
      </div>

      {/* CENTER */}
      <div className='center'>
        <h3>{name} <span>{datePosted}</span></h3>
        <h2>{post}</h2>

        <div className='tag'>
          <h4>{tag1}</h4>
          <h4>{tag2}</h4>
        </div>
      </div>

      {/* BOTTOM */}
      <div className="bottom">
        <div>
          <h3 className="salary">{pay}</h3>
          <p>{location}</p>
        </div>

        <button>Apply Now</button>
      </div>

    </div>
  )
}

export default Card