import { useState } from 'react'
import EmployeeList from './components/EmployeeList'
import Department from './components/Department'
import Articles from './components/Articles'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
        {/* <EmployeeList /> */}
        {/* <Department /> */}
        <Articles />
    </>
  )
}

export default App
