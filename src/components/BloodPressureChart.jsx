import { Line } from "react-chartjs-2";
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Tooltip,
    Legend
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend);

export default function BloodPressureChart({ patientData, loading, error }) {

    if (loading) return <p>Loading...</p>;
    if (error) return <p>Error loading data</p>;
    if (!patientData?.diagnosis_history?.length) {
        console.log(patientData)
        return <p>No data found</p>;
    }

    const lastFour = patientData.diagnosis_history.slice(-4);

    const labels = lastFour.map(
        item => `${item.month}, ${item.year}`
    );

    const systolicValues = lastFour.map(
        item => item.blood_pressure.systolic.value
    );

    const diastolicValues = lastFour.map(
        item => item.blood_pressure.diastolic.value
    );

    const latest = lastFour[lastFour.length - 1];

    const chartData = {
        labels,
        datasets: [
            {
                label: "Systolic",
                data: systolicValues,
                borderColor: "#d35bdb",
                backgroundColor: "#d35bdb",
                tension: 0.4,
                pointRadius: 5
            },
            {
                label: "Diastolic",
                data: diastolicValues,
                borderColor: "#7660f3",
                backgroundColor: "#7660f3",
                tension: 0.4,
                pointRadius: 5
            }
        ]
    };

    const options = {
        responsive: true,
        plugins: { legend: { display: false } },
        scales: {
            y: {
                min: 60,
                max: 180,
                ticks: { stepSize: 20 }
            }
        }
    };

    return (
        <div className="flex flex-col">
            <h1 className='text-2xl font-semibold tracking-tight mb-10'>Diagnosis History</h1>
            <div className="flex md:flex-row flex-col gap-6 bg-[#f4f0fa]  rounded-lg">
                <div className="w-full md:w-2/3 p-4">
                    <Line data={chartData} options={options} />
                </div>

                <div className="flex flex-1 md:flex-col justify-start gap-x-20 md:gap-6  p-7 md:p-4">
                    <div className="text-[#072635] font-semibold flex flex-col gap-1">
                        Systolic
                        <div className="text-3xl text-[#072635]">{latest.blood_pressure.systolic.value}</div>
                        <div className="text-[#072635] font-normal">{latest.blood_pressure.systolic.levels}</div>
                    </div>
                    <hr className="w-full hidden md:flex" style={{ borderTop: "0.0025px solid #808080" }} />
                    <div className="text-[#072635] font-semibold flex flex-col gap-1">
                        Diastolic
                        <div className="text-3xl text-[#072635]">{latest.blood_pressure.diastolic.value}</div>
                        <div className="text-[#072635] font-normal">{latest.blood_pressure.diastolic.levels}</div>
                    </div>
                </div>
            </div>      
        </div>
    );
}
