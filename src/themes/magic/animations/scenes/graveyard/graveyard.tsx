import React from 'react'

type Props = {}

const Graveyard = (props: Props) => {
  return (
    <section className='relative isolate min-h-[200svh] h-[200svh] w-full'>
        <div className='absolute top-0 w-full h-auto'>
            <img src="/themes/magic/background/graveyard/forest-underground.png" className='w-full' alt="" />
        </div>
    </section>
  )
}

export default Graveyard