import React from 'react';
import { useParams } from 'react-router-dom';
import ApplicationForm from '../components/ApplicationForm';

const EditApplicationPage = () => {
    const { id } = useParams();
    return <ApplicationForm key={id} />;
};

export default EditApplicationPage;