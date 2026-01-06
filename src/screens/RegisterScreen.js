import React, { useEffect, useState } from 'react';
import { View, Text, Button, TextInput } from 'react-native';
import { initDB, getNotes, addNote, deleteNote } from '../databases/database.js';

export default function NotesScreen() {
  const [notes, setNotes] = useState([]);
  const [newNote, setNewNote] = useState('');
  const [selectedIds, setSelectedIds] = useState([]);
  
  useEffect(() => {
    (async () => {
      await initDB();
      const data = await getNotes();
      setNotes(data);
    })();
  }, []);
  
  // zone d'ajout de numm
  const handleAddNote = async () => {
    if (newNote.trim()) {
      await addNote(newNote);
      setNewNote('');
      setNotes(await getNotes());
    }
  };
  
  // selection de   num
  const toggleSelection = (id) => {
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter(selectedId => selectedId !== id));
    } else {
      setSelectedIds([...selectedIds, id]);
    }
  };
  
  // supp de note deja selectioner
  const handleDeleteSelected = async () => {
    for (let id of selectedIds) {
      await deleteNote(id);
    }
    setSelectedIds([]);
    setNotes(await getNotes());
  };
  
  // select all
  const handleSelectAll = () => {
    if (selectedIds.length === notes.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(notes.map(note => note.id));
    }
  };
  
  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 20, marginBottom: 10 }}>Liste des notes :</Text>
      
      {/* zone pour saisir la note  */}
      <TextInput
        style={{
          borderWidth: 1,
          borderColor: '#ccc',
          padding: 10,
          marginBottom: 10,
        }}
        placeholder="Entrez une note..."
        value={newNote}
        onChangeText={setNewNote}
      />
      
      {/* Liste des notes */}
      {notes.map(note => (
        <Text 
          key={note.id}
          onPress={() => toggleSelection(note.id)}
          style={{
            padding: 10,
            marginBottom: 5,
            backgroundColor: selectedIds.includes(note.id) ? '#d0e0ff' : '#f0f0f0',
          }}
        >
          {selectedIds.includes(note.id) ? '☑ ' : '☐ '}{note.text}
        </Text>
      ))}
      
      {/* les btns */}
      <View style={{ marginTop: 20 }}>
        <Button title="Ajouter" onPress={handleAddNote} />
        <View style={{ height: 10 }} />
        <Button title="Sélectionner tout" onPress={handleSelectAll} />
        <View style={{ height: 10 }} />
        <Button 
          title={`Supprimer (${selectedIds.length})`} 
          onPress={handleDeleteSelected}
          color="red"
          disabled={selectedIds.length === 0}
        />
      </View>
    </View>
  );
}
