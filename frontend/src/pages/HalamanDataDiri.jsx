import React from 'react';
import FormBiometrik from '../components/FormBiometrik';

export default function HalamanDataDiri({ initialValues, onSubmitBiometrik, isLoading }) {
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <FormBiometrik
        initialValues={initialValues}
        onSubmit={onSubmitBiometrik}
        isLoading={isLoading}
      />
    </div>
  );
}
