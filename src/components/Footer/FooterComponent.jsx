import React, { useState, useEffect } from 'react'

export default function FooterComponent({footer}) {
  return (
    <div>

    <footer className="bg-dark mt-5 py-5">
        <div className="container-xl">
            <p className="text-white text-center fs-4 mt-4 m-md-0">{footer}</p>
        </div>
    </footer>
    </div>
  )
}
