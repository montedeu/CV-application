import { useState } from 'react';
import '../styles/PracticalExperience.css';
import SubmitEditButton from './SubmitEditButton';

function PracticalExperience() {
    const [companyName, setCompanyName] = useState('');
    const [positionTitle, setPositionTitle] = useState('');
    const [mainTasks, setMainTasks] = useState('');
    const [dateOfWork, setDateOfWork] = useState('');
    const [isEditing, setIsEditing] = useState(true);

    const handleToggle = () => {
        setIsEditing(!isEditing);
    };

    return (
        <div className='practical-experience-section'>
            <span className='practical-experience-title'>Practical Experience</span>
            
            {isEditing ? (
                <>
                    <div className="formInput">
                        <label htmlFor="companyName">Company Name</label>
                        <input 
                            type="text" 
                            id="companyName" 
                            placeholder="e.g. Tech Solutions Ltd." 
                            value={companyName} 
                            onChange={(e) => setCompanyName(e.target.value)} 
                        />
                    </div>
                    <div className="formInput">
                        <label htmlFor="positionTitle">Position Title</label>
                        <input 
                            type="text" 
                            id="positionTitle" 
                            placeholder="e.g. Software Engineer" 
                            value={positionTitle} 
                            onChange={(e) => setPositionTitle(e.target.value)} 
                        />
                    </div>
                    <div className="formInput">
                        <label htmlFor="mainTasks">Main Tasks</label>
                        <input 
                            type="text" 
                            id="mainTasks" 
                            placeholder="e.g. Developed web applications using React and Node.js" 
                            value={mainTasks} 
                            onChange={(e) => setMainTasks(e.target.value)} 
                        />
                    </div>
                    <div className="formInput">
                        <label htmlFor="dateOfWork">Date of Work</label>
                        <input 
                            type="text" 
                            id="dateOfWork" 
                            placeholder="e.g. January 2020 - December 2022" 
                            value={dateOfWork} 
                            onChange={(e) => setDateOfWork(e.target.value)} 
                        />
                    </div>
                </>
            ) : (
                <div className="display-section">
                    {companyName && <div className="display-item">
                        <span className="display-label">Company Name:</span>
                        <span className="display-value">{companyName}</span>
                    </div>}
                    {positionTitle && <div className="display-item">
                        <span className="display-label">Position Title:</span>
                        <span className="display-value">{positionTitle}</span>
                    </div>}
                    {mainTasks && <div className="display-item">
                        <span className="display-label">Main Tasks:</span>
                        <span className="display-value">{mainTasks}</span>
                    </div>}
                    {dateOfWork && <div className="display-item">
                        <span className="display-label">Date of Work:</span>
                        <span className="display-value">{dateOfWork}</span>
                    </div>}
                </div>
            )}
            
            <SubmitEditButton onClick={handleToggle} isEditing={isEditing} />
        </div>
    )
}

export default PracticalExperience;