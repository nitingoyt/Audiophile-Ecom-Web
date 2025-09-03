import React from 'react'

const Header = ({title}) => {
  return (
    <section className='headphones-header'>
        <div className='headphones-header__inner container'>
            <h2 className='headphones-header__title'>
                {title}
            </h2>
            </div>      
    </section>
  )
}

export default Header
