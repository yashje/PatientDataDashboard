import BloodPressureChart from "../components/BloodPressureChart";
import VitalsSection from "../components/VitalsSection";
import DiagnosticList from "../components/DiagnosticList";

const MiddleSection = ({ patientData, loading, error }) => {
  return (
    <div className='bg-[#fff] flex-1 w-full overflow-y-auto flex flex-col justify-between rounded-lg m-4 px-4 py-5 gap-5'>
      <BloodPressureChart patientData={patientData} loading={loading} error={error} />
      <VitalsSection patientData={patientData} />
      <DiagnosticList patientData={patientData} loading={loading} />
    </div>
  )
}

export default MiddleSection