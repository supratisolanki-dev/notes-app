import { useState } from "react";

function NotesApp(){

    const [notes, setNotes] = useState(['Old Notes']);
    const [inputValue, setInputValue] = useState('');

    //edit state
    const [editIndex, setEditIndex] = useState(null); //which note is getting edited
    const[editValue, setEditValue] = useState('');


    function handleAddNotes(){
        if(inputValue.trim() === '') return;
        setNotes([...notes, inputValue]);
        setInputValue('');
    }

    function handleDeleteNotes(indexToDelete){
        const updateNotes = notes.filter((note, index) => index !== indexToDelete);
        setNotes(updateNotes);
    }

    function handleEditClick(index){
        setEditIndex(index);
        setEditValue(notes[index]);
    }

    function handleSaveEdit(index){
        const updatedNotes = notes.map((note,i) => i === index ? editValue : note
    );
    setNotes(updatedNotes);
    setEditIndex(null);
    }
    return (
        <div style={{border : '1px solid purple', padding: '10px'}}>
            <h2>Notes App</h2>
            <input 
            type ='text'
            value={inputValue}
            onChange={(e)=> setInputValue(e.target.value)}
            placeholder="Enter New Note Here"
            />
            <button onClick={handleAddNotes}>Add Note</button>

            {notes.length === 0 ? (
                <p> No Notes Found !</p>
            ):(
                <ul>
                    {notes.map((note,index) => (
                        <li key={index}>
                            {editIndex === index ? (
                                <>
                                <input type="text"
                                value={editValue}
                                onChange={(e) => setEditValue(e.target.value)}
                                />
                                <button onClick={() => handleSaveEdit(index)}>Save</button>
                                </>
                            ):(
                                <>
                                {note}
                                <button onClick={() => handleEditClick(index)}>Edit </button>
                                <button onClick={() => handleDeleteNotes(index)}>Delete </button>
                                </>
                        )}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}

export default NotesApp;
