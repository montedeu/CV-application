import { useState } from 'react';
import '../styles/GeneralInformation.css';
import SubmitEditButton from './SubmitEditButton';

function GeneralInformationSection() {
    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [phoneNumber, setPhoneNumber] = useState('');
    const [isEditing, setIsEditing] = useState(true);

    const handleToggle = () => {
        setIsEditing(!isEditing);
    };

    return (
        <div className="general-information-section">
            <span className="general-information-title">General Information</span>
            
            {isEditing ? (
                <>
                    <div className="formInput">
                        <label htmlFor="fullName">Full Name</label>
                        <input 
                            type="text" 
                            id="fullName" 
                            placeholder="e.g. John Doe" 
                            value={fullName} 
                            onChange={(e) => setFullName(e.target.value)} 
                        />
                    </div>
                    <div className="formInput">
                        <label htmlFor="email">Email</label>
                        <input 
                            type="email" 
                            id="email" 
                            placeholder="e.g. john.doe@example.com" 
                            value={email} 
                            onChange={(e) => setEmail(e.target.value)} 
                        />
                    </div>
                    <div className="formInput">
                        <label htmlFor="phoneNumber">Phone Number</label>
                        <input 
                            type="tel" 
                            id="phoneNumber" 
                            placeholder="e.g. +1234567890" 
                            value={phoneNumber} 
                            onChange={(e) => setPhoneNumber(e.target.value)} 
                        />
                    </div>
                </>
            ) : (
                <div className="display-section">
                    {fullName && <div className="display-item">
                        <span className="display-label">Full Name:</span>
                        <span className="display-value">{fullName}</span>
                    </div>}
                    {email && <div className="display-item">
                        <span className="display-label">Email:</span>
                        <span className="display-value">{email}</span>
                    </div>}
                    {phoneNumber && <div className="display-item">
                        <span className="display-label">Phone Number:</span>
                        <span className="display-value">{phoneNumber}</span>
                    </div>}
                </div>
            )}
            
            <SubmitEditButton onClick={handleToggle} isEditing={isEditing} />
        </div>
    )
}

export default GeneralInformationSection;