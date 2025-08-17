import React from 'react'

const Profilebutton = () => {
return (
    <div>
       <button
       onClick={() => {
            window.location.href = '/UserProfile';
          }}
           className="fixed bottom-4 left-4 bg-gray-800 text-white p-3 rounded-full shadow-lg hover:bg-gray-700 flex items-center justify-center">
      <img
        src="https://via.placeholder.com/40"
        alt="User"
        className="w-10 h-10 rounded-full"
      />
    </button>
    </div>
  )
}

export default Profilebutton


