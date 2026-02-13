import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useMedicine } from '../context/MedicineContext';
import logo from '../assets/images/logo.png';
import './AddMedicine.css';

const AddMedicine = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const editId = searchParams.get('id');
  const { medicines, addMedicine, updateMedicine } = useMedicine();

  const [formData, setFormData] = useState({
    name: '', dose: '', icon: '💊', color: '#E8D7FF',
    time: '08:00', frequency: 'Every day', duration: '', durationUnit: 'days'
  });

  const icons = ['💊', '💉', '🩹', '🧪', '💨', '🧬'];
  const colors = ['#E8D7FF', '#D7F0FF', '#FFE8E8', '#D7E8FF', '#E8E8E8', '#D7FFE8', '#E8FFD7', '#FFE8D7'];
  const frequencies = ['Every day', 'Every week', 'Every 2 weeks', 'Every month', 'As needed'];

  useEffect(() => {
    if (editId) {
      const medicine = medicines.find(m => m.id === parseInt(editId));
      if (medicine) {
        setFormData({
          name: medicine.name,
          dose: medicine.dose,
          icon: medicine.icon,
          color: medicine.color,
          time: medicine.time || '08:00',
          frequency: medicine.frequency,
          duration: medicine.duration || '',
          durationUnit: medicine.durationUnit || 'days'
        });
      }
    }
  }, [editId, medicines]);

  const handleChange = (e) => setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editId) updateMedicine(parseInt(editId), formData);
    else addMedicine(formData);
    navigate('/home');
  };

  return (
    <div className="app-container">
      <div className="add-medicine-header">
        <div className="add-medicine-header-top">
          <button className="back-btn" onClick={() => navigate(-1)}>← Back</button>
          <img src={logo} alt="Neural" className="add-logo" />
        </div>
        <h1>{editId ? 'Edit Medicine' : 'Add Medicine'}</h1>
      </div>

      <form onSubmit={handleSubmit} className="add-medicine-form">
        <div className="form-section">
          <label>Medicine Name</label>
          <input type="text" name="name" value={formData.name} onChange={handleChange}
            placeholder="Enter medicine name" required />
        </div>

        <div className="form-section">
          <label>Dosage</label>
          <input type="text" name="dose" value={formData.dose} onChange={handleChange}
            placeholder="e.g., 50mg" required />
        </div>

        <div className="form-section">
          <label>Icon</label>
          <div className="icon-selector">
            {icons.map(icon => (
              <button key={icon} type="button"
                className={`icon-option ${formData.icon === icon ? 'selected' : ''}`}
                onClick={() => setFormData(prev => ({ ...prev, icon }))}>
                {icon}
              </button>
            ))}
          </div>
        </div>

        <div className="form-section">
          <label>Color</label>
          <div className="color-selector">
            {colors.map(color => (
              <button key={color} type="button"
                className={`color-option ${formData.color === color ? 'selected' : ''}`}
                style={{ background: color }}
                onClick={() => setFormData(prev => ({ ...prev, color }))} />
            ))}
          </div>
        </div>

        <div className="form-section">
          <label>Time</label>
          <input type="time" name="time" value={formData.time} onChange={handleChange} required />
        </div>

        <div className="form-section">
          <label>Frequency</label>
          <select name="frequency" value={formData.frequency} onChange={handleChange} required>
            {frequencies.map(f => <option key={f} value={f}>{f}</option>)}
          </select>
        </div>

        <div className="form-section">
          <label>Duration (Optional)</label>
          <div className="duration-input">
            <input type="number" name="duration" value={formData.duration} onChange={handleChange}
              placeholder="e.g., 7" min="1" />
            <select name="durationUnit" value={formData.durationUnit} onChange={handleChange}>
              <option value="days">Days</option>
              <option value="weeks">Weeks</option>
              <option value="months">Months</option>
            </select>
          </div>
        </div>

        <button type="submit" className="save-btn">
          {editId ? '✅ Update Medicine' : '➕ Add Medicine'}
        </button>
      </form>
    </div>
  );
};

export default AddMedicine;
