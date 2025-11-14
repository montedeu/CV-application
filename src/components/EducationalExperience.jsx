import { useState } from 'react';
import '../styles/EducationalExperience.css';
import SubmitEditButton from './SubmitEditButton';

function EducationalExperience() {
    const [schoolName, setSchoolName] = useState('');
    const [titleOfStudy, setTitleOfStudy] = useState('');
    const [dateOfStudy, setDateOfStudy] = useState('');
    const [isEditing, setIsEditing] = useState(true);

    const handleToggle = () => {
        setIsEditing(!isEditing);
    };

    return (
        <div className="educational-experience-section">
            <span className="educational-experience-title">Educational Experience</span>
            
            {isEditing ? (
                <>
                    <div className="formInput">
                        <label htmlFor="schoolName">School Name</label>
                        <input 
                            type="text" 
                            id="schoolName" 
                            placeholder="e.g. University of Education" 
                            value={schoolName} 
                            onChange={(e) => setSchoolName(e.target.value)} 
                        />
                    </div>
                    <div className="formInput">
                        <label htmlFor="titleOfStudy">Title of Study</label>
                        <input 
                            type="text" 
                            id="titleOfStudy" 
                            placeholder="e.g. Bachelor of Science in Computer Science" 
                            value={titleOfStudy} 
                            onChange={(e) => setTitleOfStudy(e.target.value)} 
                        />
                    </div>
                    <div className="formInput">
                        <label htmlFor="dateOfStudy">Date of Study</label>
                        <input 
                            type="text" 
                            id="dateOfStudy" 
                            placeholder="e.g. September 2015 - June 2019" 
                            value={dateOfStudy} 
                            onChange={(e) => setDateOfStudy(e.target.value)} 
                        />
                    </div>
                </>
            ) : (
                <div className="display-section">
                    {schoolName && <div className="display-item">
                        <span className="display-label">School Name:</span>
                        <span className="display-value">{schoolName}</span>
                    </div>}
                    {titleOfStudy && <div className="display-item">
                        <span className="display-label">Title of Study:</span>
                        <span className="display-value">{titleOfStudy}</span>
                    </div>}
                    {dateOfStudy && <div className="display-item">
                        <span className="display-label">Date of Study:</span>
                        <span className="display-value">{dateOfStudy}</span>
                    </div>}
                </div>
            )}
            
            <SubmitEditButton onClick={handleToggle} isEditing={isEditing} />
        </div>
    )
}

export default EducationalExperience;