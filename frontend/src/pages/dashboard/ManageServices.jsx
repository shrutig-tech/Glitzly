import { useState, useEffect } from 'react';
import { useOutletContext } from 'react-router-dom';
import { serviceAPI } from '../../services/api';
import toast from 'react-hot-toast';
import { HiPlus, HiPencil, HiTrash, HiX } from 'react-icons/hi';

const CATEGORIES = ['Hair', 'Skin', 'Nails', 'Spa', 'Makeup', 'Beard', 'Massage', 'Waxing', 'Facial', 'Other'];

const ManageServices = () => {
  const { salon } = useOutletContext();
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingService, setEditingService] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    category: 'Hair',
    price: '',
    duration: '',
    gender: 'unisex',
  });

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {
    try {
      const { data } = await serviceAPI.getMyServices();
      setServices(data);
    } catch (error) {
      toast.error('Failed to load services');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const openModal = (service = null) => {
    if (service) {
      setEditingService(service);
      setFormData({
        name: service.name,
        description: service.description || '',
        category: service.category,
        price: service.price,
        duration: service.duration,
        gender: service.gender,
      });
    } else {
      setEditingService(null);
      setFormData({ name: '', description: '', category: 'Hair', price: '', duration: '', gender: 'unisex' });
    }
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingService) {
        await serviceAPI.update(editingService._id, {
          ...formData,
          price: Number(formData.price),
          duration: Number(formData.duration),
        });
        toast.success('Service updated!');
      } else {
        await serviceAPI.create({
          ...formData,
          price: Number(formData.price),
          duration: Number(formData.duration),
        });
        toast.success('Service added!');
      }
      setShowModal(false);
      fetchServices();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Operation failed');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this service?')) return;
    try {
      await serviceAPI.delete(id);
      toast.success('Service deleted');
      fetchServices();
    } catch (error) {
      toast.error('Failed to delete service');
    }
  };

  const categoryIcons = {
    'Hair': '💇', 'Skin': '✨', 'Nails': '💅', 'Spa': '🧖',
    'Makeup': '💄', 'Beard': '🧔', 'Massage': '💆', 'Waxing': '🌸',
    'Facial': '🧴', 'Other': '⭐',
  };

  if (loading) {
    return (
      <div className="space-y-4">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="card p-4">
            <div className="h-5 skeleton rounded w-1/3 mb-2"></div>
            <div className="h-4 skeleton rounded w-1/2"></div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-900">Manage Services</h2>
        <button onClick={() => openModal()} className="btn-primary text-sm flex items-center">
          <HiPlus className="w-5 h-5 mr-1" /> Add Service
        </button>
      </div>

      {services.length === 0 ? (
        <div className="card p-12 text-center">
          <div className="text-6xl mb-4">💇</div>
          <h3 className="text-xl font-semibold text-gray-800 mb-2">No services yet</h3>
          <p className="text-gray-500 mb-6">Add your first service to start receiving bookings</p>
          <button onClick={() => openModal()} className="btn-primary">
            <HiPlus className="w-5 h-5 mr-1 inline" /> Add Your First Service
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {services.map(service => (
            <div key={service._id} className="card p-4 flex items-center justify-between">
              <div className="flex items-center space-x-3 flex-1">
                <span className="text-2xl">{categoryIcons[service.category] || '⭐'}</span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-2">
                    <h4 className="font-semibold text-gray-900">{service.name}</h4>
                    <span className={`badge text-xs ${
                      service.gender === 'men' ? 'bg-blue-50 text-blue-600' :
                      service.gender === 'women' ? 'bg-pink-50 text-pink-600' :
                      'bg-gray-50 text-gray-600'
                    }`}>
                      {service.gender}
                    </span>
                    <span className="badge text-xs bg-brand-50 text-brand-600">{service.category}</span>
                  </div>
                  <p className="text-sm text-gray-500 mt-0.5">
                    ₹{service.price} · {service.duration} min
                    {service.description && ` · ${service.description}`}
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-2 ml-4">
                <button
                  onClick={() => openModal(service)}
                  className="p-2 text-gray-400 hover:text-brand-600 hover:bg-brand-50 rounded-lg transition-colors"
                >
                  <HiPencil className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleDelete(service._id)}
                  className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                >
                  <HiTrash className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto animate-fadeIn">
            <div className="flex items-center justify-between p-6 border-b border-gray-100">
              <h3 className="text-lg font-semibold">
                {editingService ? 'Edit Service' : 'Add New Service'}
              </h3>
              <button onClick={() => setShowModal(false)} className="p-1 hover:bg-gray-100 rounded-lg">
                <HiX className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Service Name *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g., Haircut & Styling"
                  required
                  className="input-field"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Description</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Brief description of the service"
                  rows={2}
                  className="input-field resize-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Category *</label>
                  <select name="category" value={formData.category} onChange={handleChange} className="input-field">
                    {CATEGORIES.map(cat => (
                      <option key={cat} value={cat}>{categoryIcons[cat]} {cat}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Gender</label>
                  <select name="gender" value={formData.gender} onChange={handleChange} className="input-field">
                    <option value="unisex">Unisex</option>
                    <option value="men">Men</option>
                    <option value="women">Women</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Price (₹) *</label>
                  <input
                    type="number"
                    name="price"
                    value={formData.price}
                    onChange={handleChange}
                    placeholder="500"
                    required
                    min="0"
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Duration (min) *</label>
                  <input
                    type="number"
                    name="duration"
                    value={formData.duration}
                    onChange={handleChange}
                    placeholder="45"
                    required
                    min="10"
                    className="input-field"
                  />
                </div>
              </div>
              <div className="flex space-x-3 pt-2">
                <button type="button" onClick={() => setShowModal(false)} className="btn-secondary flex-1">
                  Cancel
                </button>
                <button type="submit" className="btn-primary flex-1">
                  {editingService ? 'Update Service' : 'Add Service'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageServices;
