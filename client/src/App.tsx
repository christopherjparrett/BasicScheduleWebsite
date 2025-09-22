import React, { useState, useEffect } from 'react';
import ScheduleTable from './components/ScheduleTable';
import ScheduleForm from './components/ScheduleForm';
import { ScheduleEntry } from './types/schedule';

const API_BASE_URL = 'http://localhost:5000';

function App() {
  const [scheduleEntries, setScheduleEntries] = useState<ScheduleEntry[]>([]);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingEntry, setEditingEntry] = useState<ScheduleEntry | null>(null);
  const [loading, setLoading] = useState(true);

  // Fetch schedule entries
  const fetchScheduleEntries = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/schedule`);
      if (response.ok) {
        const data = await response.json();
        setScheduleEntries(data);
      }
    } catch (error) {
      console.error('Error fetching schedule entries:', error);
    } finally {
      setLoading(false);
    }
  };

  // Create or update schedule entry
  const saveScheduleEntry = async (entry: Omit<ScheduleEntry, 'id' | 'createdAt' | 'updatedAt'>) => {
    try {
      const url = editingEntry 
        ? `${API_BASE_URL}/schedule/${editingEntry.id}`
        : `${API_BASE_URL}/schedule`;
      
      const method = editingEntry ? 'PUT' : 'POST';
      
      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(entry),
      });

      if (response.ok) {
        await fetchScheduleEntries();
        setIsFormOpen(false);
        setEditingEntry(null);
      }
    } catch (error) {
      console.error('Error saving schedule entry:', error);
    }
  };

  // Delete schedule entry
  const deleteScheduleEntry = async (id: number) => {
    try {
      const response = await fetch(`${API_BASE_URL}/schedule/${id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        await fetchScheduleEntries();
      }
    } catch (error) {
      console.error('Error deleting schedule entry:', error);
    }
  };

  // Open form for editing
  const handleEdit = (entry: ScheduleEntry) => {
    setEditingEntry(entry);
    setIsFormOpen(true);
  };

  // Open form for creating new entry
  const handleAddNew = () => {
    setEditingEntry(null);
    setIsFormOpen(true);
  };

  // Close form
  const handleCloseForm = () => {
    setIsFormOpen(false);
    setEditingEntry(null);
  };

  useEffect(() => {
    fetchScheduleEntries();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading schedule...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <header className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Student Schedule</h1>
          <p className="text-gray-600">Manage your weekly schedule</p>
        </header>

        <div className="mb-6">
          <button
            onClick={handleAddNew}
            className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-200"
          >
            Add New Entry
          </button>
        </div>

        <ScheduleTable
          entries={scheduleEntries}
          onEdit={handleEdit}
          onDelete={deleteScheduleEntry}
        />

        {isFormOpen && (
          <ScheduleForm
            entry={editingEntry}
            onSave={saveScheduleEntry}
            onClose={handleCloseForm}
          />
        )}
      </div>
    </div>
  );
}

export default App;
