import { useState } from 'react';
import '../styles/SubmitEditButton.css';

function SubmitEditButton({ onClick, isEditing }) {
    return (
        <div className="submit-edit-button-container">
            <button className="submit-edit-button" onClick={onClick}>
                {isEditing ? 'Submit' : 'Edit'}
            </button>
        </div>
    )
}

export default SubmitEditButton;