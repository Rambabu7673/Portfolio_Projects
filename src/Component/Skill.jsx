import React from 'react'
import skills from './data/skills.json'

const Skill = () => {

 
  return (
    <>
      <div className="container  skill"  id='Skill'>
        <h2>SKILLS</h2>
        <div className="items"
        >
          {skills.map((data) => {
            return(
            <>
                <div className="item" key={data.id}
                 data-aos="flip-left"
                data-aos-duration="1000"
                >
                  <img src={`/assets/${data.imageSrc}`} alt="" />
                  <h4>{ data.title}</h4>
            </div>
              </>
            )
          })}
        </div>
        
        
    </div>
    </>
  )
}

export default Skill
