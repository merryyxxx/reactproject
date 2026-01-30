import React from 'react'
import { Route } from 'react-router-dom'

const Routes = () => {
  return (
   <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/about" element={
        <PR>
            <About />
        </PR>
    } />

<Route path="/user" element={<User />}>
     <Route path="/profile" element={<About />} />
</Route>

   </Routes>
  )
}

export default Routes