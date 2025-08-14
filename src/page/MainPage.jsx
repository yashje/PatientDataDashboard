import LeftSideBar from "../components/LeftSideBar"
import MiddleSection from "../components/MiddleSection"
import RightSideBar from "../components/RightSideBar"
import { usePatientDataByName } from "../api/usePatientData"
import { useState } from 'react';

const MainPage = () => {

    const [selected, setSelected] = useState(null);
    const [name, setName] = useState('Jessica Taylor');
    const { allPatients, patientData, loading, error } = usePatientDataByName(name);

    return (
        <div className="flex flex-row justify-between h-[65rem]">
            <LeftSideBar setSelected={setSelected} selected={selected} setName={setName} allPatients={allPatients} />
            <MiddleSection patientData={patientData} loading={loading} error={error} />
            <RightSideBar patientData={patientData} />
        </div>
    )
}

export default MainPage