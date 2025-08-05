import React from 'react'
import "./Song.css"


const Song = () => {

    const data = [
        {songName:"Mahiya ve",
         description:"Lorem, ipsum dolor sit amet consectetur adipisicing elit. Laudantium at quae quisquam temporibus voluptatem! Eos?"
        },

        {songName:"Sun ve",
        description:"Lorem, ipsum dolor sit amet consectetur adipisicing elit. Laudantium at quae quisquam temporibus voluptatem! Eos?"
        },

        {songName:"Bol ve",
        description:"Lorem, ipsum dolor sit amet consectetur adipisicing elit. Laudantium at quae quisquam temporibus voluptatem! Eos?"
        }
    ]


  return (
    <div>
        <div className="songWrapper">
            {data.map((val,index)=>(
                <div key={index} className="songCard">
                <h2>{val.songName}</h2>
                <p>{val.description}</p>
                <button onClick={()=>{alert("downloading")}}>Download Now</button>
                </div>
            ))}
        </div>
    </div>
  )
}

export default Song