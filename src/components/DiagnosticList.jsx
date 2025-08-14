
const DiagnosticList = ({ loading, patientData }) => {
    if (loading) return <div>Loading...</div>;

    return (
        <div className="p-4 bg-[#fff] min-h-[21.8125rem] overflow-y-auto">
            <h2 className="text-xl font-bold mb-4">Diagnostic List</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 bg-gray-100 p-2 font-semibold">
                <div>Problem/Diagnosis</div>
                <div className="hidden sm:flex">Description</div>
                <div>Status</div>
            </div>
            {patientData.diagnostic_list.map((item, index) => (
                    <div
                        key={index}
                    className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-left p-4"
                    >
                        <div>{item.name}</div>
                        <div className="hidden sm:flex">{item.description}</div>
                        <div >{item.status}</div>
                    </div>
                ))
            }
        </div>
    );
};

export default DiagnosticList;
