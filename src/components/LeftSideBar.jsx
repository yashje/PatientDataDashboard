
const LeftSideBar = ({ setSelected, selected, setName, allPatients }) => {

  return (
    <div className=' bg-[#fff] w-[20%] m-4 min-w-[285px]  xl:flex hidden flex-col rounded-lg px-4 py-5 gap-5'>
      <div className='flex justify-between items-center'>
        <h2 className='font-bold text-[18px] tracking-wide'>Patients</h2>
        <img src="search_FILL0_wght300_GRAD0_opsz24.svg" alt="search" className='w-[18px] h-[18px]' />
      </div>
      <div className="overflow-y-auto flex-1">
        {allPatients ? (
          <ul className="flex flex-col gap-6">
            {allPatients.map((patient, index) => (
              <li
                onClick={() => (setSelected(index), setName(patient.name))}
                key={patient.name}
                className={`flex cursor-pointer gap-6 rounded-full transition-colors duration-600 ease-in-out  ${selected === index ? 'bg-gray-600/10' : 'bg-white'}`}
              >
                <img src={patient.profile_picture} alt={patient.name} className="h-[48px] w-[48px]" />
                <div className="flex flex-col">
                  <h4 className="font-semibold text-md">{patient.name}</h4>
                  <div className="flex text-[#808080]">
                    <p>{patient.gender},</p>
                    <span>{patient.age}</span>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <h1>Loading...</h1>
        )}
      </div>
    </div>
  )
}

export default LeftSideBar