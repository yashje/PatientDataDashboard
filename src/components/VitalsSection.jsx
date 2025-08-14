
const VitalsSection = ({ patientData }) => {

    return (
        <div className="flex flex-col sm:flex-row gap-4 mb-4">
            <div className="bg-[#E6F4FA] flex flex-col items-start rounded-lg p-4 sm:w-1/3 w-full">
                <div className="w-12 h-12 flex items-center justify-center rounded-full bg-white text-2xl">
                    <img src="respiratoryrate.svg" alt="respiratoryrate.svg" />
                </div>
                <div className="mt-3 text-gray-700 text-sm">Respiratory Rate</div>
                <div className="text-2xl font-bold">
                    {patientData?.diagnosis_history?.[0].respiratory_rate?.value}
                </div>
                <div
                    className={`text-sm ${patientData?.diagnosis_history?.[0].respiratory_rate.levels
                            .toLowerCase()
                            .includes("normal")
                            ? "text-gray-500"
                            : "text-red-500"
                        }`}
                >
                    {patientData?.diagnosis_history?.[0].respiratory_rate.levels}
                </div>
            </div>

            <div className="bg-[#FDEEEF] flex flex-col items-start rounded-lg p-4 sm:w-1/3 w-full">
                <div className="w-12 h-12 flex items-center justify-center rounded-full bg-white text-2xl">
                    <img src="temperature.svg" alt="temperature" />
                </div>
                <div className="mt-3 text-gray-700 text-sm">Temperature</div>
                <div className="text-2xl font-bold">
                    {patientData?.diagnosis_history?.[0].temperature?.value}
                </div>
                <div
                    className={`text-sm ${patientData?.diagnosis_history?.[0].temperature.levels
                            .toLowerCase()
                            .includes("normal")
                            ? "text-gray-500"
                            : "text-red-500"
                        }`}
                >
                    {patientData?.diagnosis_history?.[0].temperature.levels}
                </div>
            </div>

            <div className="bg-[#FDE9F3] flex flex-col items-start rounded-lg p-4 sm:w-1/3 w-full">
                <div className="w-12 h-12 flex items-center justify-center rounded-full bg-white text-2xl">
                    <img src="HeartBPM.svg" alt="HeartBPM" />
                </div>
                <div className="mt-3 text-gray-700 text-sm">Heart Rate</div>
                <div className="text-2xl font-bold">
                    {patientData?.diagnosis_history?.[0].heart_rate?.value}
                </div>
                <div
                    className={`text-sm ${patientData?.diagnosis_history?.[0].heart_rate.levels
                            .toLowerCase()
                            .includes("normal")
                            ? "text-gray-500"
                            : "text-red-500"
                        }`}
                >
                    {patientData?.diagnosis_history?.[0].heart_rate.levels}
                </div>
            </div>
        </div>
    );

}

export default VitalsSection