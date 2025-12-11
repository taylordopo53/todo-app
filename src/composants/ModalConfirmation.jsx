import React from 'react';

const ModalConfirmation = ({ message, onConfirm, onCancel }) => {
    return (
        <div className="fixed top-0 left-0 w-full h-full bg-gray-800 bg-opacity-50 flex justify-center items-center">
            <div className="bg-white p-8 rounded-md shadow-lg  max-w-80 md:w-full text-center">
                <p className="text-lg mb-4">{message}</p>
                <div className="flex md:justify-end justify-center">
                    <button onClick={onCancel} className="bg-gray-300 px-4 py-2 rounded-md mr-4">Annuler</button>
                    <button onClick={onConfirm} className="bg-red-500 text-white px-4 py-2 rounded-md">Confirmer</button>
                </div>
            </div>
        </div>
    );
};

export default ModalConfirmation;
