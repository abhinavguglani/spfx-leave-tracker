import * as React from 'react';
import { useState } from 'react';
import type { ILeaveTrackerProps } from './ILeaveTrackerProps';
import styles from './LeaveTracker.module.scss';

const SpFxApp = () => {
  const [leave, setLeave] = useState<ILeaveTrackerProps>({name: '', leaveType: 'Casual', fromDate: '', toDate: '', reason: ''});

  const [leaveList, setLeaveList] = useState<ILeaveTrackerProps[]>([]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>): void => {
    setLeave({ ...leave, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent): void => {
    e.preventDefault();
    setLeaveList([...leaveList, leave]);
    setLeave({ name: '', leaveType: 'Casual', fromDate: '', toDate: '', reason: '' });
  };

  return (
    <div className={styles.leaveContainer}>
      <h2 className={styles.leaveHeading}>Leave Application Form</h2>
      <form className={styles.leaveForm} onSubmit={handleSubmit}>
        <input type="text" name="name" placeholder="Your Name" value={leave.name} onChange={handleChange} required />

        <select name="leaveType" value={leave.leaveType} onChange={handleChange}>
          <option value="Casual">Casual</option>
          <option value="Sick">Sick</option>
        </select>

        <input type="date" name="fromDate" value={leave.fromDate} onChange={handleChange} required />

        <input type="date" name="toDate" value={leave.toDate} onChange={handleChange} required />

        <input type="text" name="reason" placeholder="Reason" value={leave.reason} onChange={handleChange} />

        <button type="submit">Apply</button>
      </form>

      <h3 className={styles.submittedHeading}>Submitted Leaves</h3>
      
      <ul className={styles.leaveList}>
        {leaveList.map((l, index) => (
          <li key={index} className={styles.leaveItem}>
            <strong>{l.name}</strong> - {l.leaveType} Leave ({l.fromDate} to {l.toDate})<br />
            <span className={styles.reason}>Reason: {l.reason}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default SpFxApp;
