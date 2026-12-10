import React from 'react'
import Navbar from './assets/Components/Navbar'
import Card from './assets/Components/Card'
import Footer from './assets/Components/footer'
function App() {
  return (
    <div>
      <Navbar />
      <div style={{ display: 'flex', flexDirection: 'row', flexWrap: 'wrap' }}>
        <Card />
        <Card />
        <Card />
        <Card />
        <Card />
        <Card />
        <Card />
        <Card />
      </div>

      <Footer />

    </div>

  )
}

export default App