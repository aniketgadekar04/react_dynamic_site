import React from 'react'
import { NavLink, useRouteError } from 'react-router-dom'

function ErrorPage() {
  const error = useRouteError()
  return (
    <div><h1>{error.data}</h1>
      <NavLink to='/'><button>Go Home</button></NavLink>
    </div>
  )
}

export default ErrorPage