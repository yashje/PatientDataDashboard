import { useState, useEffect } from 'react';

const username = 'coalition';
const password = 'skills-test';
const basicAuth = 'Basic ' + btoa(`${username}:${password}`);

export function usePatientsData() {
    const [allPatients, setAllPatients] = useState(null);
    const [jessicaData, setJessicaData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetch('https://fedskillstest.coalitiontechnologies.workers.dev', {
            headers: {
                Authorization: basicAuth,
                'Content-Type': 'application/json',
            },
        })
            .then((res) => {
                if (!res.ok) throw new Error('Failed to fetch patients data');
                return res.json();
            })
            .then((json) => {
                setAllPatients(json);
                const jessica = json.find((p) => p.name === 'Jessica Taylor');
                setJessicaData(jessica);
                setLoading(false);
            })
            .catch((err) => {
                setError(err);
                setLoading(false);
            });
    }, []);

    return { allPatients, jessicaData, loading, error };
}

export const usePatientDataByName = (name) => {
    const [allPatients, setAllPatients] = useState(null);
    const [patientData, setPatientData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            try {
                const res = await fetch('https://fedskillstest.coalitiontechnologies.workers.dev', {
                    headers: {
                        Authorization: basicAuth,
                        'Content-Type': 'application/json',
                    },
                });
                if (!res.ok) throw new Error('Failed to fetch patients data');
                const json = await res.json();
                setAllPatients(json);

                if (name) {
                    const person = json.find((p) => p.name === name);
                    setPatientData(person);
                } else {
                    setPatientData(null);
                }
            } catch (err) {
                setError(err);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [name]);

    return { allPatients, patientData, loading, error };
};

