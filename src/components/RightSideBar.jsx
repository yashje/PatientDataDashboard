
const RightSideBar = ({ patientData }) => {

  return (
    <div className="min-w-[285px] w-[20%] lg:flex hidden flex-col">
      <div className='bg-[#fff] h-fit m-4 flex flex-col rounded-lg px-4 py-5 gap-5'>
        {patientData && (
          <>
            <div className="flex flex-col p-4 gap-4 items-center">
              <img src={patientData.profile_picture} alt="jessica" className="h-[200px] w-[200px]" />
              <h2 className="text-2xl font-semibold">{patientData.name}</h2>
            </div>
            <div className="px-4 flex flex-col gap-5">
              <div>
                <h2 className="text-[#5a5b5c]">Date of Birth</h2>
                <p className="font-semibold">{patientData.date_of_birth}</p>
              </div>
              <div>
                <h2 className="text-[#5a5b5c]">Gender</h2>
                <p className="font-semibold">{patientData.gender}</p>
              </div>
              <div>
                <h2 className="text-[#5a5b5c]">Contact Info.</h2>
                <p className="font-semibold">{patientData.phone_number}</p>
              </div>
              <div>
                <h2 className="text-[#5a5b5c]">Emergency Contacts</h2>
                <p className="font-semibold">{patientData.emergency_contact}</p>
              </div>
              <div>
                <h2 className="text-[#5a5b5c]">Insurance Provider</h2>
                <p className="font-semibold">{patientData.insurance_type}</p>
              </div>
              <button className="text-[#072635] bg-[#01F0D0] text-sm font-semibold py-2 rounded-full w-fit px-4 mt-4">Show All Information</button>
            </div>
          </>
        )}
      </div>
      {patientData && (
        <div className="bg-[#fff] flex-1 m-4 flex overflow-y-auto flex-col rounded-lg px-4 py-4 gap-4">
            <h2 className="text-xl font-bold ">Lab Results</h2>
          {patientData.lab_results.map((labTest, index) => (
                <div
                  key={`${index}`}
                  className="flex justify-between items-center p-1 hover:bg-gray-50 cursor-pointer"
                >
                  <span>{labTest}</span>
                  {labTest.includes("Report") ? (
                    <a href="#" className="text-gray-700 hover:text-black">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-5 w-5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2m-4-4l-4 4m0 0l-4-4m4 4V4"
                        />
                      </svg>
                    </a>
                  ) : (
                    <span className="text-gray-400">N/A</span>
                  )}
                </div>
              ))
            }
        </div>
      )}
    </div>
  )
}

export default RightSideBar;