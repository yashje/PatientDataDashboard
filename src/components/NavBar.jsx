import React from 'react'

const NavBar = () => {
    return (
        <div className='m-4 bg-[#fff] flex rounded-full p-3 items-center justify-between shadow-md px-3'> 
            <div>
                <img src="TestLogo.svg" alt="Logo" />
            </div>
            <ul className='gap-10 text-[15px] hidden lg:flex font-semibold'>
                <li>Overview</li>
                <li>Patients</li>
                <li>Schedule</li>
                <li>Message</li>
                <li>Transactions</li>
            </ul>
            <div className='hidden flex-col text-[15px] sm:flex mr-3 font-semibold'>
                <h2>Dr. Jose Simmons</h2>
                <p className="font-normal text-[#808080]">General Practitioner</p>
            </div>
        </div>
    )
}

export default NavBar